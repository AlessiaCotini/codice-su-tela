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
    // la scheda completa
    public required string DescriptionIt { get; set; }
    public required string DescriptionEn { get; set; }
    public required string[] FeaturesIt { get; set; }
    public required string[] FeaturesEn { get; set; }
    public required string ChallengeIt { get; set; }
    public required string ChallengeEn { get; set; }
    public required string[] Tech { get; set; }

    // i link: possono mancare
    public string? SiteUrl { get; set; }
    public string? RepoUrl { get; set; }
    public string? ApiRepoUrl { get; set; }

}