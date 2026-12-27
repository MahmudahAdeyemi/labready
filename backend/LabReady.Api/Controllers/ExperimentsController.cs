using LabReady.Api.Experiments;
using Microsoft.AspNetCore.Mvc;

namespace LabReady.Api.Controllers;

[ApiController]
[Route("api/experiments")]
public class ExperimentsController(ExperimentStore store) : ControllerBase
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
}