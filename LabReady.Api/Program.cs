using LabReady.Api.Experiments;
using LabReady.Api.Tutor;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSingleton<ExperimentStore>();
builder.Services.AddHttpClient<ITutorService, GeminiTutorService>(client =>
{
    client.Timeout = TimeSpan.FromSeconds(20);
});

// New: let the React app call this API from another address.
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();   // New
app.MapControllers();

app.Run();