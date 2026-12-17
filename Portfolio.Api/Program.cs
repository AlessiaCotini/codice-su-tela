using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Data;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<PortfolioDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration.GetConnectionString("Portfolio"),
        npgsql => npgsql.EnableRetryOnFailure()));

// l'indirizzo del frontend: online arriva dalla configurazione, in locale è questo
var frontendUrl = builder.Configuration["FrontendUrl"] ?? "http://localhost:5174";

builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins(frontendUrl)
              .WithMethods("GET"));
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseCors("Frontend");


app.MapGet("api/projects", async (PortfolioDbContext db, string lang = "it") =>
{
    var projects = await db.Projects.OrderBy(p => p.Id).ToListAsync();
    return projects.Select(p => toDto(p, lang));
});

app.MapGet("api/projects/{slug}", async (string slug, PortfolioDbContext db, string lang = "it") =>
{
    var project = await db.Projects.FirstOrDefaultAsync(p => p.Slug == slug);
    return project is null ? Results.NotFound() : Results.Ok(toDto(project, lang));
});

ProjectDto toDto(Project p, string lang)
{
    var en = lang == "en";
    return new ProjectDto(
        p.Id,
        p.Slug,
        en ? p.TitleEn : p.TitleIt,
        en ? p.SummaryEn : p.SummaryIt,
        p.Year,
        en ? p.DescriptionEn : p.DescriptionIt,
        en ? p.FeaturesEn : p.FeaturesIt,
        en ? p.ChallengeEn : p.ChallengeIt,
        p.Tech,
        p.SiteUrl,
        p.RepoUrl,
        p.ApiRepoUrl);
}

app.Run();

record ProjectDto(
    int Id,
    string Slug,
    string Title,
    string Summary,
    int Year,
    string Description,
    string[] Features,
    string Challenge,
    string[] Tech,
    string? SiteUrl,
    string? RepoUrl,
    string? ApiRepoUrl);