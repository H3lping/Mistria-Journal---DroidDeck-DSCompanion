using System.IO.Compression;
using System.Text;
using Garethp.ModsOfMistriaInstallerLib.Seam;

// Only modify an isolated, disposable copy made by the launcher.
var stage=Path.GetFullPath(Environment.CurrentDirectory);
var parent=Directory.GetParent(stage);
if (parent==null || !parent.Name.StartsWith("mj-session-") ||
    Path.GetFileName(stage)!="game" || !File.Exists(Path.Combine(parent.FullName,".journal-stage")) ||
    !File.Exists("assets.zip") || File.Exists("assets.bak.zip")) return 2;

try {
    var code=Path.Combine(AppContext.BaseDirectory,"mod","mistria_journal","gml","Journal.gml");
    if(!File.Exists(code))return 3;
    Environment.SetEnvironmentVariable("MOMI_SEAM_CATALOG",null);
    var (name,bytes)=PayloadResolver.SeamCatalog();
    var catalog=SeamCatalogLoader.Load(bytes,name);
    var files=new Dictionary<string,byte[]>(StringComparer.Ordinal);
    void Add(string path,string text)=>files.Add(path,Encoding.UTF8.GetBytes(text));
    using(var source=new ZipPristineSource("assets.zip")){
        if(source.Has(SeamStager.HookCatalogRel))return 4;
        var plan=SeamStager.StageAll(catalog,source);
        foreach(var (path,edit) in plan.Files)files.Add(path,edit.Encode());
        foreach(var (file,body) in PayloadResolver.MmapiSources())
            files.Add(SeamStager.MmapiTreePrefix+file,body);
        Add(SeamStager.HookCatalogRel,plan.HookCatalogGml);
        Add(SeamStager.InstanceNamesRel,InstanceNamesRenderer.Render(InstanceNameCollector.Collect(source)));
        Add(SeamStager.ObjectParentsRel,ObjectParentsRenderer.Render(ObjectParentCollector.Collect(source)));
        Add(SeamStager.ModFoldersRel,ModFoldersRenderer.Render(new[]{"mistria_journal"}));
        files.Add("gml/scripts/mistria_journal/Journal.gml",File.ReadAllBytes(code));
    }
    using(var archive=ZipFile.Open("assets.zip",ZipArchiveMode.Update)){
        foreach(var (path,data) in files){
            archive.GetEntry(path)?.Delete();
            using var output=archive.CreateEntry(path,CompressionLevel.Fastest).Open();
            output.Write(data);
        }
    }
    using var verify=ZipFile.OpenRead("assets.zip");
    foreach(var (path,data) in files){
        var entry=verify.GetEntry(path);
        if(entry==null||entry.Length!=data.Length)return 5;
        using var input=entry.Open();
        using var copy=new MemoryStream();
        input.CopyTo(copy);
        if(!copy.ToArray().SequenceEqual(data))return 5;
    }
    return 0;
} catch (Exception) { return 6; }

// Adapter for the staging engine's diagnostic callback. No file or network logging.
namespace Garethp.ModsOfMistriaInstallerLib {
    internal static class Logger {
        internal static void Log(string message) => Console.Error.WriteLine(message);
    }
}
