using System.Text.Json;
using System.Text.RegularExpressions;

namespace LabReady.Api.Experiments;

public record ExperimentSummary(string Id, string Title, string Course);

public class ExperimentStore(IWebHostEnvironment env)
{
    private readonly string _folder = Path.Combine(env.ContentRootPath, "Data", "experiments");

    // For the home screen: id, title and course of every experiment.
    public List<ExperimentSummary> List()
    {
        var list = new List<ExperimentSummary>();
        foreach (var file in Directory.GetFiles(_folder, "*.json"))
        {
            using var doc = JsonDocument.Parse(File.ReadAllText(file));
            var root = doc.RootElement;
            list.Add(new ExperimentSummary(
                root.GetProperty("id").GetString()!,
                root.GetProperty("title").GetString()!,
                root.GetProperty("course").GetString()!));
        }
        return list;
    }

    // The full JSON for one experiment, or null if it doesn't exist.
    public string? GetJson(string id)
    {
        // Only allow ids like "ohms-law", so nobody can read other files.
        if (!Regex.IsMatch(id, "^[a-z0-9-]{1,50}$")) return null;
        var path = Path.Combine(_folder, id + ".json");
        return File.Exists(path) ? File.ReadAllText(path) : null;
    }
}