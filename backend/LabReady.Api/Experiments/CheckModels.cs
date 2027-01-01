namespace LabReady.Api.Experiments;

// The parts of an experiment's "readings" section that the checker needs.
public record GraphConfig(string X, string Y);
public record AnswerConfig(string Id, string Label, string Unit, string From);
public record ReadingsConfig(
    string Model,
    GraphConfig Graph,
    List<AnswerConfig> Answers,
    int MinReadings,
    double TolerancePercent);

// What the frontend sends.
public record CheckRequest(
    List<Dictionary<string, double>> Readings,
    Dictionary<string, double> Answers);

// What the API sends back.
public record FitResult(double Gradient, double Intercept);
public record AnswerResult(
    string Id, string Label, string Unit,
    double StudentValue, double ExpectedValue, double ErrorPercent, bool Correct);
public record CheckResponse(bool AllCorrect, FitResult Fit, List<AnswerResult> Answers);