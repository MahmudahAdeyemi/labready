using LabReady.Api.Experiments;
using LabReady.Api.Reports;
using Microsoft.AspNetCore.Mvc;

namespace LabReady.Api.Controllers;

[ApiController]
[Route("api/reports")]
public class ReportsController(ExperimentStore store, ReportFeedbackService reports) : ControllerBase
{
    private const long MaxImageBytes = 5 * 1024 * 1024; // 5 MB
    private static readonly string[] AllowedTypes = ["image/jpeg", "image/png", "image/webp"];

    // POST /api/reports/feedback
    [HttpPost("feedback")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> Feedback([FromForm] ReportFeedbackRequest request, CancellationToken ct)
    {
        if (string.IsNullOrWhiteSpace(request.ReportText) && request.Image is null)
            return BadRequest(new { error = "Send the report as text, an image, or both." });

        if (request.Image is not null && request.Image.Length > MaxImageBytes)
            return BadRequest(new { error = "Image must be 5 MB or smaller." });

        if (request.Image is not null && !AllowedTypes.Contains(request.Image.ContentType))
            return BadRequest(new { error = "Image must be JPG, PNG or WebP." });

        var experiment = store.GetDetails(request.ExperimentId);
        if (experiment is null)
            return NotFound(new { error = "Experiment not found." });

        var feedback = await reports.ReviewAsync(experiment, request.ReportText, request.Image, ct);
        return Ok(new ReportFeedbackResponse(feedback));
    }
}