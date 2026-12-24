namespace LabReady.Api.Reports;

// Sent as multipart/form-data, because it can include a photo.
public class ReportFeedbackRequest
{
    public string ExperimentId { get; set; } = "";
    public string? ReportText { get; set; }   // typed report (optional)
    public IFormFile? Image { get; set; }     // photo of the report (optional)
}

public record ReportFeedbackResponse(string? Feedback);