import sys,runpy,tempfile,io,zipfile,json
from pathlib import Path
from build import package
check=runpy.run_path(sys.argv[1])['package_zip']
with tempfile.TemporaryDirectory() as tmp:
    folder=Path(tmp)
    for name in ['Apply.exe','JournalLauncher.exe']:(folder/name).write_bytes(b'fixture only')
    dep=dict(url='https://builds.dotnet.microsoft.com/dotnet/Runtime/fixture.zip',sha256='a'*64,unzip=True,to='MJ/runtime')
    data=package(folder,dep,check)
    m=check(data)
    assert m['permissions']==['game-files:read'] and m['link']['token'] and m['games']==[{'steam':2142790}]
    assert m['install']['exe']['replace']=='FieldsOfMistria.exe'
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        for name in ['game/'+m['install']['exe']['with'],'game/MJ/Apply.exe','game/MJ/mod/mistria_journal/manifest.toml','page/live.js']:assert name in z.namelist()
    print('PASS fixture package, permissions, token and redirect')
