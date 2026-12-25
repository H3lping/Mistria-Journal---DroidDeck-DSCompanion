using Garethp.ModsOfMistriaInstallerLib;
// Runs out of process. Only an isolated game copy may be patched.
var stage = Path.GetFullPath(Environment.CurrentDirectory);
var parent = Directory.GetParent(stage);
if (parent == null || !parent.Name.StartsWith("mj-session-") ||
    Path.GetFileName(stage)!="game" || !File.Exists(Path.Combine(parent.FullName,".journal-stage")) ||
    !File.Exists("assets.zip") || File.Exists("assets.bak.zip")) return 2;
var mods=Path.Combine(AppContext.BaseDirectory,"mod");
if (!Directory.Exists(mods) || Directory.GetFileSystemEntries(mods).Length!=1 ||
    !File.Exists(Path.Combine(mods,"mistria_journal","manifest.toml"))) return 3;
var list=MistriaLocator.GetMods(stage,mods);
if(list.Count!=1) return 3;
var result=new ModInstaller(stage,mods,null).InstallMods(list,(_,_)=>{});
return result.Installed.Count==1 && result.Skipped.Count==0 ? 0 : 4;
