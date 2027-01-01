using LabReady.Api.Experiments;
using Microsoft.AspNetCore.Mvc;

namespace LabReady.Api.Controllers;

[ApiController]
[Route("api/experiments")]
public class ExperimentsController(ExperimentStore store, ReadingsChecker checker) : ControllerBase
{
    // GET /api/experiments
    [HttpGet]
    public IActionResult List() => Ok(store.List());

    // GET /api/experiments/ohms-law
    [HttpGet("{id}")]
    public IActionResult Get(string id)
    {
        var json = store.GetJson(id);
        return json is null
            ? NotFound(new { error = "Experiment not found." })
            : Content(json, "application/json");
    }
    // POST /api/experiments/ohms-law/check
    [HttpPost("{id}/check")]
    public IActionResult Check(string id, CheckRequest request)
    {
        var config = store.GetReadingsConfig(id);
        if (config is null)
            return NotFound(new { error = "Experiment not found." });

        var (result, error) = checker.Check(config, request);
        return error is null ? Ok(result) : BadRequest(new { error });
    }
}