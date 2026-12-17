using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Portfolio.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddEcobio : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "ApiRepoUrl", "ChallengeEn", "ChallengeIt", "DescriptionEn", "DescriptionIt", "FeaturesEn", "FeaturesIt", "RepoUrl", "SiteUrl", "Slug", "SummaryEn", "SummaryIt", "Tech", "TitleEn", "TitleIt", "Year" },
                values: new object[] { 3, null, "Balancing what the client asked for with what I believed would work better.", "Conciliare le richieste del cliente con quello che, secondo me, era più funzionale.", "An eco-friendly shop needed a website to be found and to present its products. I handled the whole job for a real client: Figma mockup, hand-drawn logo and development.", "Un negozio ecosostenibile aveva bisogno di un sito per farsi trovare e raccontare i suoi prodotti. Ho seguito tutto il lavoro per un cliente reale: mockup in Figma, logo disegnato a mano e sviluppo.", new[] { "Products grouped by category", "Email contact form and WhatsApp button", "Shop location with Google Maps", "Cookie banner and legal pages" }, new[] { "Prodotti divisi per categoria", "Modulo di contatto via email e pulsante WhatsApp", "Mappa del negozio con Google Maps", "Cookie banner e pagine legali" }, null, "https://www.ecobiofficial.it", "ecobio", "The website of a refill soap shop in Rome.", "Il sito di un negozio di saponi alla spina a Roma.", new[] { "React", "Vite", "Bootstrap", "React Router", "EmailJS", "Figma" }, "Ecobio", "Ecobio", 2026 });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 3);
        }
    }
}
