namespace Portfolio.Api.Data;

public class Project
{
    public int Id { get; set; }
    public required string Slug { get; set; }
    public required string TitleIt { get; set; }
    public required string TitleEn { get; set; }
    public required string SummaryIt { get; set; }
    public required string SummaryEn { get; set; }
    public int Year { get; set; }
    public string? SiteUrl { get; set; }

}