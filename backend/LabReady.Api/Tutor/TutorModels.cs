namespace LabReady.Api.Tutor;

public record TutorRequest(string ExperimentId, string Step, string Issue, string? StudentInput);

public record TutorResponse(string? Message);

public interface ITutorService
{
    Task<string?> ExplainAsync(string experimentTitle, string experimentContext, TutorRequest request, CancellationToken ct);
}