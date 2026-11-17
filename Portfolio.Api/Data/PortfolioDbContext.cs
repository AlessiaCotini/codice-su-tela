using Microsoft.EntityFrameworkCore;

namespace Portfolio.Api.Data;

public class PortfolioDbContext : DbContext
{
    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options) : base(options)
    { }
    public DbSet<Project> Projects => Set<Project>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Project>().HasData(
            new Project
            {
                Id = 1,
                Slug = "bellariva",
                TitleIt = "Bellariva",
                TitleEn = "Bellariva",
                SummaryIt = "Sartoria digitale: catalogo, configuratore 3D e appuntamenti.",
                SummaryEn = "Digital tailoring: catalogue, 3D configurator and appointments.",
                Year = 2026,
                SiteUrl = "https://sartoria-digitale-frontend.vercel.app"
            },
              new Project
              {
                  Id = 2,
                  Slug = "codice-su-tela",
                  TitleIt = "Codice su Tela",
                  TitleEn = "Code on Canvas",
                  SummaryIt = "Questo portfolio: una mostra 3D dei miei progetti.",
                  SummaryEn = "This portfolio: a 3D exhibition of my projects.",
                  Year = 2026,
                  SiteUrl = null
              }
        );
    }
}