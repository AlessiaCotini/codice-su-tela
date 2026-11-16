var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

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
    new Project(1, "bellariva", "Bellariva", 2026, "https://sartoria-digitale-frontend.vercel.app"),
    new Project(2, "codice-su-tela", "Codice su tela", 2026, null),
};

app.MapGet("api/projects", ()=> projects);

app.MapGet("api/projects/{slug}", (string slug)=>{

var project = projects.FirstOrDefault(p => p.Slug == slug);
return project is null ? Results.NotFound() : Results.Ok(project);
});

app.Run();

 record Project (int Id , string Slug , string Title, int Year, string? SiteUrl);

