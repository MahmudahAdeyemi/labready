using System.Net.Http.Json;
using System.Text.Json;

namespace LabReady.Api.Ai;

/// <summary>The only class that talks to Gemini. Everything else uses this.</summary>
public class GeminiClient(HttpClient http, IConfiguration config, ILogger<GeminiClient> logger)
{
    // Sends a prompt (and optionally one image) and returns Gemini's text reply,
    // or null if Gemini is unavailable.
    public async Task<string?> GenerateAsync(string prompt, byte[]? image = null, string? imageMimeType = null, CancellationToken ct = default)
    {
        var apiKey = config["Gemini:ApiKey"];
        var model = config["Gemini:Model"] ?? "gemini-2.5-flash";
        if (string.IsNullOrWhiteSpace(apiKey))
            return null;

        var parts = new List<object> { new { text = prompt } };
        if (image is not null && imageMimeType is not null)
        {
            parts.Add(new
            {
                inline_data = new { mime_type = imageMimeType, data = Convert.ToBase64String(image) }
            });
        }

        var body = new { contents = new[] { new { parts } } };

        try
        {
            using var req = new HttpRequestMessage(HttpMethod.Post,
                $"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent");
            req.Headers.Add("x-goog-api-key", apiKey);
            req.Content = JsonContent.Create(body);

            using var res = await http.SendAsync(req, ct);
            if (!res.IsSuccessStatusCode)
            {
                logger.LogWarning("Gemini returned {Status}", res.StatusCode);
                return null;
            }

            using var json = await JsonDocument.ParseAsync(await res.Content.ReadAsStreamAsync(ct), cancellationToken: ct);
            return json.RootElement
                .GetProperty("candidates")[0]
                .GetProperty("content")
                .GetProperty("parts")[0]
                .GetProperty("text")
                .GetString()?.Trim();
        }
        catch (Exception ex) when (ex is HttpRequestException or TaskCanceledException or JsonException or KeyNotFoundException or IndexOutOfRangeException)
        {
            logger.LogWarning(ex, "Gemini call failed");
            return null;
        }
    }
}