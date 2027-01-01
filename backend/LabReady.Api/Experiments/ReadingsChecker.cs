
namespace LabReady.Api.Experiments;

public class ReadingsChecker
{
    // Returns either a result or an error message, never both.
    public (CheckResponse? Result, string? Error) Check(ReadingsConfig config, CheckRequest request)
    {
        // 1. Enough readings?
        if (request.Readings is null || request.Readings.Count < config.MinReadings)
            return (null, $"Record at least {config.MinReadings} readings.");

        // 2. Turn each reading into an (x, y) point, using the axis names from the experiment.
        var points = new List<(double X, double Y)>();
        foreach (var reading in request.Readings)
        {
            if (!reading.TryGetValue(config.Graph.X, out var x) ||
                !reading.TryGetValue(config.Graph.Y, out var y))
                return (null, $"Each reading needs '{config.Graph.X}' and '{config.Graph.Y}'.");

            if (!double.IsFinite(x) || !double.IsFinite(y))
                return (null, "Readings must be ordinary numbers.");

            points.Add((x, y));
        }

        // A line needs at least two different x values.
        if (points.Select(p => p.X).Distinct().Count() < 2)
            return (null, "Take readings at two or more different settings.");

        // 3. Fit the best-fit line. Ohm's law goes through the origin; other models don't.
        var fit = config.Model == "ohm" ? FitThroughOrigin(points) : FitLine(points);

        // 4. Compare each answer with the value the line gives.
        var results = new List<AnswerResult>();
        foreach (var answer in config.Answers)
        {
            if (request.Answers is null ||
                !request.Answers.TryGetValue(answer.Id, out var student) ||
                !double.IsFinite(student))
                return (null, $"Enter a value for {answer.Label}.");

            double expected = answer.From switch
            {
                "gradient" => fit.Gradient,
                "-gradient" => -fit.Gradient,
                "intercept" => fit.Intercept,
                _ => double.NaN
            };
            if (double.IsNaN(expected))
                return (null, $"The experiment file has an unknown answer source '{answer.From}'.");

            double errorPercent = Math.Abs(expected) < 1e-9
                ? (Math.Abs(student) < 1e-9 ? 0 : 100)
                : Math.Abs(student - expected) / Math.Abs(expected) * 100;

            results.Add(new AnswerResult(
                answer.Id, answer.Label, answer.Unit,
                student, Math.Round(expected, 3), Math.Round(errorPercent, 1),
                errorPercent <= config.TolerancePercent));
        }

        var response = new CheckResponse(
            results.All(r => r.Correct),
            new FitResult(Math.Round(fit.Gradient, 4), Math.Round(fit.Intercept, 4)),
            results);
        return (response, null);
    }

    // Best line y = b·x through (0, 0): b = Σxy / Σx²
    private static FitResult FitThroughOrigin(List<(double X, double Y)> points)
    {
        double sumXY = points.Sum(p => p.X * p.Y);
        double sumXX = points.Sum(p => p.X * p.X);
        return new FitResult(sumXY / sumXX, 0);
    }

    // Best line y = a + b·x (least squares)
    private static FitResult FitLine(List<(double X, double Y)> points)
    {
        double meanX = points.Average(p => p.X);
        double meanY = points.Average(p => p.Y);
        double top = points.Sum(p => (p.X - meanX) * (p.Y - meanY));
        double bottom = points.Sum(p => (p.X - meanX) * (p.X - meanX));
        double gradient = top / bottom;
        return new FitResult(gradient, meanY - gradient * meanX);
    }
    
}