using LabReady.Api.Ai;
using LabReady.Api.Experiments;
using LabReady.Api.Tutor;
using LabReady.Api.Reports;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddScoped<ReportFeedbackService>();
builder.Services.AddScoped<ReportFeedbackService>();
builder.Services.AddSingleton<ReadingsChecker>();

builder.Services.AddSingleton<ExperimentStore>();
builder.Services.AddHttpClient<GeminiClient>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(30); // images take longer
});
builder.Services.AddScoped<ITutorService, GeminiTutorService>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

app.UseSwagger();
app.UseSwaggerUI();

app.UseCors();
app.MapControllers();

app.Run();