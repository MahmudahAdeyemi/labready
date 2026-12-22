using System.Text.Json;
using LabReady.Api.Experiments;
using LabReady.Api.Tutor;
using Microsoft.AspNetCore.Mvc;

namespace LabReady.Api.Controllers;

[ApiController]
[Route("api/tutor")]
public class TutorController(ExperimentStore store, ITutorService tutor) : ControllerBase
{
    // POST /api/tutor
    [HttpPost]
    public async Task<IActionResult> Explain(TutorRequest request, CancellationToken ct)
    {
        var json = store.GetJson(request.ExperimentId);
        if (json is null)
            return NotFound(new { error = "Experiment not found." });

        using var doc = JsonDocument.Parse(json);
        var root = doc.RootElement;
        var title = root.GetProperty("title").GetString() ?? "";
        var context = root.TryGetProperty("tutorContext", out var c) ? c.GetString() ?? "" : "";

        var message = await tutor.ExplainAsync(title, context, request, ct);
        return Ok(new TutorResponse(message));
    }
}