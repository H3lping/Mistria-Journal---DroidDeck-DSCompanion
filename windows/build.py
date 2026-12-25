"""Build a private Windows test artifact. Never publish or edit Steam settings."""
import hashlib, io, json, os, platform, runpy, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import urlopen
ROOT=Path(__file__).resolve().parent
MOMI='bc7933ff568c795f828c3e6afb2657d02ea4987f'
CATALOG='ca51480efbcc70e0b0902633829ec919613006ca'

def runtime(tmp):
    # Pin the exact Microsoft release inside the generated package.
    source='https://builds.dotnet.microsoft.com/dotnet/release-metadata/10.0/releases.json'
    with urlopen(source,timeout=60) as r: meta=json.load(r)
    rt=next(x['runtime'] for x in meta['releases'] if x.get('runtime',{}).get('version')==meta['latest-runtime'])
    asset=next(x for x in rt['files'] if x['rid']=='win-x64' and x['url'].endswith('/dotnet-runtime-'+rt['version']+'-win-x64.zip'))
    url=asset['url']
    if not url.startswith('https://builds.dotnet.microsoft.com/dotnet/Runtime/'):raise ValueError(url)
    print('Runtime:',url,flush=True)
    with urlopen(url,timeout=90) as r: data=r.read(128*1024*1024)
    if hashlib.sha512(data).hexdigest()!=asset['hash'].lower():raise ValueError('Microsoft runtime SHA512 mismatch')
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        z.extractall(tmp/'runtime')
    # The apphost loads hostfxr and CoreCLR directly. No dotnet CLI is invoked.
    for suffix in ['host/fxr/*/hostfxr.dll','shared/Microsoft.NETCore.App/*/coreclr.dll']:
        if not any((tmp/'runtime').glob(suffix)):
            raise ValueError('Missing '+suffix+' in '+url+' '+repr(z.namelist()[:8]))
    return dict(url=url,sha256=hashlib.sha256(data).hexdigest(),unzip=True,to='MJ/runtime')

def package(files,download,validator):
    manifest=json.loads((ROOT/'companion.json').read_text())
    if urlparse(download['url']).hostname!='builds.dotnet.microsoft.com':raise ValueError('unapproved runtime')
    manifest['install']['downloads']=[download]
    b=io.BytesIO()
    with zipfile.ZipFile(b,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('companion.json',json.dumps(manifest,indent=2))
        for folder,prefix in [(ROOT/'page','page'),(ROOT/'mod','game/MJ/mod'),(files,'game/MJ')]:
            for p in sorted(folder.rglob('*')):
                if p.is_file() and p.suffix.lower()!='.pdb':
                    z.write(p,prefix+'/'+p.relative_to(folder).as_posix())
    data=b.getvalue()
    validator(data)
    return data

def main():
    if platform.system()!='Windows':sys.exit('Windows x64 build machine required')
    momi,catalog=[Path(p).resolve() for p in sys.argv[1:]]
    for path,ref in [(momi,MOMI),(catalog,CATALOG)]:
        if subprocess.check_output(['git','rev-parse','HEAD'],cwd=path,text=True).strip()!=ref:sys.exit('Wrong dependency revision')
    check=runpy.run_path(str(catalog/'tools/validate.py'))['package_zip']
    out=ROOT/'out/review'
    out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory() as tmpdir:
        tmp=Path(tmpdir)
        files=tmp/'payload'
        files.mkdir()
        subprocess.run([sys.executable,'-m','PyInstaller','--onefile','--noconsole','--clean','--noconfirm','--name','JournalLauncher','--distpath',str(files),'--specpath',tmpdir,'--workpath',str(tmp/'work'),str(ROOT/'src/launcher.py')],check=True)
        # Work on a temporary source copy. Keep the pinned checkout unchanged.
        library=tmp/'ModsOfMistriaInstallerLib'
        shutil.copytree(momi/library.name,library,ignore=shutil.ignore_patterns('bin','obj'))
        targets=ROOT/'installer/Dependencies.targets'
        shutil.copyfile(targets,library/'Directory.Build.targets')
        rar=library/'ModTypes/RarMod.cs'
        original=rar.read_text(encoding='utf-8-sig')
        rar.write_text(original.replace('RarArchive.Open(rarPath)', '(RarArchive)RarArchive.OpenArchive(rarPath)'),encoding='utf-8')
        subprocess.run(['dotnet','publish',str(ROOT/'installer/Apply.csproj'),'-c','Release','-r','win-x64','--self-contained','false','-p:MomiRoot='+str(tmp),'-o',str(files)],check=True)
        notices=files/'notices'
        notices.mkdir()
        for src,dest in [(momi/'LICENCE.txt','MOMI.txt'),(momi/'ModsOfMistriaInstallerLib/Seam/Payload/mmapi/LICENSE','MMAPI.txt'),(ROOT.parent/'LICENSE','Journal.txt'),(ROOT.parent/'CREDITS.md','CREDITS.md')]:
            shutil.copyfile(src,notices/dest)
        download=runtime(tmp)
        env=dict(os.environ,DOTNET_ROOT_X64=str(tmp/'runtime'),DOTNET_ROOT=str(tmp/'runtime'))
        # Each must refuse to operate when run outside the required context.
        for exe in ['Apply.exe','JournalLauncher.exe']:
            if subprocess.run([str(files/exe)],cwd=tmp,env=env,timeout=45).returncode!=2:
                raise RuntimeError(exe+' failed its startup guard')
        print('Payload bytes',sum(f.stat().st_size for f in files.rglob('*') if f.is_file()),flush=True)
        data=package(files,download,check)
        name='Mistria-Journal-0.6.0-lab.2-Windows.ddcompanion'
        (out/name).write_bytes(data)
        (out/'SHA256SUMS.txt').write_text(hashlib.sha256(data).hexdigest()+'  '+name+'\n')
        (out/'runtime.json').write_text(json.dumps(download,indent=2))
        print('Validated',name,len(data),'bytes')
if __name__=='__main__':main()
