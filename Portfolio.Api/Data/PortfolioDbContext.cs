using Microsoft.EntityFrameworkCore;

namespace Portfolio.Api.Data;

public class PortfolioDbContext : DbContext
{
    public PortfolioDbContext(DbContextOptions<PortfolioDbContext> options) : base(options)
    { }
    public DbSet<Project> Projects => Set<Project>();
}