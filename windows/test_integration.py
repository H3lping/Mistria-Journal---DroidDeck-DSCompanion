"""Linux harness. Two harmless fake executables stand in for the game and MOMI."""
import json,os,socket,subprocess,sys,tempfile,time,zlib,shutil
from pathlib import Path
BASE=Path(__file__).resolve().parent
sys.path.insert(0,str(BASE/'src'))
import launcher
def n(i):return i.to_bytes(8,'little')
def blob(b):return n(len(b))+b
def inv(k):return [{'members':[{'item_id':k}]}]
def vault():
    data={'player':{'inventory':inv('ore_copper')},'farm':{'objects':[dict(object_id='basic_wood_chest',inventory=inv('perfect_copper_ore')),dict(type='shipping_bin',inventory=inv('beer'))]},'gamedata':dict(date=1209600,museum_progress=['cabbage','potato']),'header':dict(calendar_time=1209600)}
    return zlib.compress(n(len(data))+b''.join(blob(k.encode())+blob(json.dumps(v).encode()) for k,v in data.items()))
def script(path,src):
    path.write_text('#!'+sys.executable+'\n'+src)
    path.chmod(0o700)
def session(base,mode):
    root=base/'Fake Steam library'/'Fields of Mistria'
    home=root/'MJ'
    home.mkdir(parents=True)
    shutil.copy(BASE/'src/launcher.py',home)
    shutil.copy(BASE/'src/save_reader.py',home)
    (root/'assets.zip').write_bytes(b'original')
    cfg=base/'FieldsOfMistria'
    save=cfg/'001/saves/game-123-456.sav'
    save.parent.mkdir(parents=True)
    save.write_bytes(vault())
    env=dict(os.environ,TMPDIR=str(base),XDG_DATA_HOME=str(base),DROIDDECK_COMPANION_TOKEN='test-only-token',DROIDDECK_COMPANION_PORT='26791',TEST_MODE=mode)
    if mode=='missing_token':env.pop('DROIDDECK_COMPANION_TOKEN')
    script(root/'FieldsOfMistria',"""import sys,os,time,json
from pathlib import Path
assert 'DROIDDECK_COMPANION_TOKEN' not in os.environ
assert sys.argv[1:]==['-steam','two words']
base=Path(os.environ['XDG_DATA_HOME'])
(base/'result').write_bytes(Path('assets.zip').read_bytes())
if os.environ['TEST_MODE']=='active':
    f=base/'FieldsOfMistria/mod_data/mistria_journal/position.json'
    f.parent.mkdir(parents=True,exist_ok=True)
    for i in range(1,32):
        f.write_text(json.dumps(dict(v=1,seq=i,playing=1,px=25+i,py=77,private='exclude')))
        if (base/'finish').exists():break
        time.sleep(.16)
elif os.environ['TEST_MODE']!='missing_token':time.sleep(.65)
""")
    if mode!='missing_helper':
        script(home/'Apply',"""import os,sys
from pathlib import Path
assert (Path.cwd().parent/'.journal-stage').exists()
assert 'DROIDDECK_COMPANION_TOKEN' not in os.environ
Path('assets.zip').write_bytes(b'patched')
sys.exit(1 if os.environ['TEST_MODE']=='rejected' else 0)
""")
    if mode=='modded':(root/'mods').mkdir()
    with socket.socket() as server:
        server.setsockopt(socket.SOL_SOCKET,socket.SO_REUSEADDR,1)
        server.bind(('127.0.0.1',26791))
        server.listen()
        server.settimeout(6)
        proc=subprocess.Popen([sys.executable,str(home/'launcher.py'),'-steam','two words'],env=env,cwd=base)
        try:
            if mode!='missing_token':
                for connection in range(2 if mode=='active' else 1):
                    with server.accept()[0] as client:
                        client.settimeout(5)
                        with client.makefile('rb') as stream:
                            assert stream.readline()==b'test-only-token\n'
                            while True:
                                msg=json.loads(stream.readline())
                                if msg.get('kind')=='save':
                                    s=msg['data']
                                    assert s['Clock']['date']==1209600 and s['Crops']==['cabbage','potato']
                                    assert s['Pockets']==['ore_copper'] and s['Chests']==['perfect_copper_ore']
                                    if msg['mode']=='fallback':
                                        assert mode!='active'
                                        break
                                else:
                                    assert mode=='active' and msg['px']==25+msg['seq'] and 'private' not in msg
                                    if connection==1:assert msg['seq']>last
                                    last=msg['seq']
                                    break
                (base/'finish').touch()
            assert proc.wait(timeout=7)==0
        finally:
            if proc.poll() is None:proc.kill();proc.wait()
    assert (base/'result').read_bytes()==(b'patched' if mode=='active' else b'original')
    assert (root/'assets.zip').read_bytes()==b'original' and save.read_bytes()==vault()
    assert not list(base.glob('mj-session-*'))
    print('PASS',mode,'with real processes and fixture files')
if __name__=='__main__':
    for mode in ['active','missing_token','missing_helper','rejected','modded']:
        with tempfile.TemporaryDirectory() as tmp:session(Path(tmp),mode)
    with tempfile.TemporaryDirectory() as tmp:
        p=Path(tmp)/'position.json'
        for bad in ['{', 'null','[]','x'*513,'{"v":1,"seq":1,"playing":1,"px":1,"py":false}']:
            p.write_text(bad)
            assert launcher.position(p) is None
    print('PASS malformed position handling')
