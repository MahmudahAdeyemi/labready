using LabReady.Api.Experiments;
using LabReady.Api.Tutor;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();   // new: finds your endpoints
builder.Services.AddSwaggerGen();             // new: builds the Swagger docs
builder.Services.AddSingleton<ExperimentStore>();
builder.Services.AddHttpClient<ITutorService, GeminiTutorService>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(20);
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();     // new: serves the docs as JSON
    app.UseSwaggerUI();   // new: the page at /swagger
}

app.MapControllers();

app.Run();