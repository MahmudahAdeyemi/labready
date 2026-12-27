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
        var experiment = store.GetDetails(request.ExperimentId);
        if (experiment is null)
            return NotFound(new { error = "Experiment not found." });

        var message = await tutor.ExplainAsync(experiment.Title, experiment.TutorContext, request, ct);
        return Ok(new TutorResponse(message));
    }
}