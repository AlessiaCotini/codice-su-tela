using Microsoft.EntityFrameworkCore;
using Portfolio.Api.Data;


var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddDbContext<PortfolioDbContext>(options => options.UseNpgsql(builder.Configuration.GetConnectionString("Portfolio")));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();


// progetti del portfolio :
var projects = new List<Project>
{
    new Project(1, "bellariva",
    "Bellariva", "Bellariva",
    "Sartoria digitale: catalogo, configuratore 3D e appuntamenti.",
    "Digital tailoring: catalogue, 3D configurator and appointments.",
    2026, "https://sartoria-digitale-frontend.vercel.app"),
    new Project(2, "codice-su-tela", "Codice su tela","Code on Canvas", "Questo portfolio: una mostra 3D dei miei progetti.", "This portfolio: a 3D exhibition of my projects.", 2026, null),
};

app.MapGet("api/projects", () => projects);

app.MapGet("api/projects/{slug}", (string slug, string lang = "it") =>
{

    var project = projects.FirstOrDefault(p => p.Slug == slug);
    return project is null ? Results.NotFound() : Results.Ok(toDto(project, lang));
});

ProjectDto toDto(Project p, string lang) =>
lang == "en"
? new ProjectDto(p.Id, p.Slug, p.TitleEn, p.SummaryEn, p.Year, p.SiteUrl)
: new ProjectDto(p.Id, p.Slug, p.TitleIt, p.SummaryIt, p.Year, p.SiteUrl);

app.Run();

record Project(int Id, string Slug, string TitleIt, string TitleEn, string SummaryIt, string SummaryEn, int Year, string? SiteUrl);
record ProjectDto(int Id, string Slug, string Title, string Summary, int Year, string? SiteUrl);
