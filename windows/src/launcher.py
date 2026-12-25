"""Launch the game independently of the optional mod and read-only journal link."""
import json, os, shutil, socket, subprocess, sys, tempfile, threading, time
from pathlib import Path
from save_reader import decode, result
import re

def linked(p):
    return p.is_symlink() or getattr(p,'is_junction',lambda:False)()

def config():
    base = os.environ.get('LOCALAPPDATA' if os.name=='nt' else 'XDG_DATA_HOME')
    return (Path(base) if base else Path.home()/'.local/share')/'FieldsOfMistria'

class Saves:
    def __init__(self,folder):
        self.folder=folder
        self.cache=None
    def read(self):
        try:
            roots=[self.folder]
            if self.folder.is_dir():
                roots.extend(p for p in self.folder.iterdir() if p.is_dir() and not linked(p))
            folders=[r/'saves' for r in roots if (r/'saves').is_dir() and not linked(r/'saves')]
            if not folders:return result('No save folder')
            seen=0
            options=[]
            for folder in folders:
                for f in folder.iterdir():
                    if f.suffix.lower()!='.sav' or linked(f) or not f.is_file():continue
                    seen+=1
                    if not re.fullmatch(r'game-\d+(?:-(?:autosave|\d+))?\.sav',f.name,re.I):continue
                    st=f.stat()
                    options.append((st.st_mtime_ns,st.st_size,f))
            if not options:return result('No matching save')
            key=max(options)
            if self.cache!=key:
                self.data=decode(key[-1])
                self.cache=key
            return dict(self.data,Seen=seen,Matched=len(options))
        except OSError:return result('Save unavailable')
        except (ValueError,RecursionError,OverflowError):return result('Unknown save format')
        except Exception:return result('Save unavailable')

def position(path):
    try:
        if linked(path) or not path.is_file():return
        with path.open('rb') as f:raw=f.read(513)
        if len(raw)>512:return
        obj=json.loads(raw)
        values={k:obj[k] for k in ('v','seq','playing','px','py')}
        if not all(type(i) in (int,float) and int(i)==i for i in values.values()):return
        if obj['v']!=1 or obj['playing'] not in (0,1) or not 0<=obj['seq']<2**53:return
        if max(abs(obj['px']),abs(obj['py']))>=10000000:return
        return {k:int(i) for k,i in values.items()}
    except (ValueError,KeyError,TypeError,OverflowError,OSError,RecursionError):return

def packet(obj):
    return (json.dumps(obj,separators=(',',':'),allow_nan=False)+'\n').encode()

def relay(folder,status,token,port,stop,state):
    reader=Saves(folder)
    last=-1
    while not stop.is_set():
        try:
            with socket.create_connection(('127.0.0.1',port),timeout=1.2) as sock:
                sock.sendall(token.encode()+b'\n')
                due=0
                oldmode=None
                while not stop.is_set():
                    mode=state[0]
                    if time.monotonic()>=due or mode!=oldmode:
                        msg=packet(dict(kind='save',data=reader.read(),mode=mode))
                        if len(msg)<131072:sock.sendall(msg)
                        due=time.monotonic()+4
                        oldmode=mode
                    if mode=='active':
                        data=position(status)
                        if data and data['seq']>last:
                            sock.sendall(packet(data))
                            last=data['seq']
                    stop.wait(.18)
        except (OSError,ValueError):stop.wait(.75)

def stage_game(root,home,tmp,apply,env):
    if not apply.is_file() or not (root/'assets.zip').is_file():raise ValueError()
    if any((root/n).exists() for n in ('assets.bak.zip','mods','Mods')):raise ValueError()
    if tmp.is_relative_to(root):raise ValueError()
    stage=tmp/'game'
    def exclude(folder,names):
        skip=[]
        for name in names:
            path=Path(folder)/name
            if path==home:skip.append(name);continue
            if linked(path) or not (path.is_file() or path.is_dir()):raise ValueError()
        return skip
    size=0
    for folder,dirs,files in os.walk(root):
        dirs[:]=[d for d in dirs if Path(folder)/d != home]
        for name in dirs+files:
            if linked(Path(folder)/name):raise ValueError()
        size+=sum((Path(folder)/name).stat().st_size for name in files)
    if shutil.disk_usage(tmp).free < size+2*(root/'assets.zip').stat().st_size+128*1024**2:raise ValueError()
    shutil.copytree(root,stage,ignore=exclude)
    (tmp/'.journal-stage').touch()
    sandbox=dict(env,MOMI_GAME_CONFIG_DIR=str(tmp/'config'))
    if os.name=="nt":
        sandbox["DOTNET_ROOT_X64"]=sandbox["DOTNET_ROOT"]=str(home/"runtime")
    (tmp/'config').mkdir()
    subprocess.run([str(apply)],cwd=stage,env=sandbox,timeout=150,check=True,
                   stdin=subprocess.DEVNULL,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    return stage

def run(home,argv):
    root=home.parent
    suffix='.exe' if os.name=='nt' else ''
    name='FieldsOfMistria'+suffix
    original=root/name
    if not original.is_file():return 2
    env=dict(os.environ)
    if os.name=='nt' and getattr(sys,'frozen',False):
        # Do not let PyInstaller's bundled DLL directory affect the game.
        import ctypes
        ctypes.windll.kernel32.SetDllDirectoryW(None)
    token=env.pop('DROIDDECK_COMPANION_TOKEN','')
    port=env.pop('DROIDDECK_COMPANION_PORT','')
    def start(directory):
        return subprocess.Popen([str(directory/name),*argv],cwd=directory,env=env)
    if port!='26791' or not re.fullmatch(r'[!-~]{1,256}',token):return start(root).wait()
    folder=config()
    status=folder/'mod_data/mistria_journal/position.json'
    stop=threading.Event()
    state=['starting']
    thread=threading.Thread(target=relay,args=(folder,status,token,26791,stop,state),daemon=True)
    thread.start()
    tmp=None
    try:
        try:
            tmp=Path(tempfile.mkdtemp(prefix='mj-session-')).resolve()
            stage=stage_game(root,home,tmp,home/('Apply'+suffix),env)
            if linked(status) or linked(status.parent):raise ValueError()
            if status.exists():status.unlink()
            child=start(stage)
            state[0]='active'
        except (OSError,ValueError,subprocess.SubprocessError):
            state[0]='fallback'
            child=start(root)
        return child.wait()
    finally:
        stop.set()
        thread.join(2)
        if tmp:shutil.rmtree(tmp,ignore_errors=True)

if __name__=='__main__':
    home=Path(sys.executable if getattr(sys,'frozen',False) else __file__).resolve().parent
    sys.exit(run(home,sys.argv[1:]))
