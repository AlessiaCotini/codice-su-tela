using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace Portfolio.Api.Migrations
{
    /// <inheritdoc />
    public partial class SeedProjects : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Projects",
                columns: new[] { "Id", "SiteUrl", "Slug", "SummaryEn", "SummaryIt", "TitleEn", "TitleIt", "Year" },
                values: new object[,]
                {
                    { 1, "https://sartoria-digitale-frontend.vercel.app", "bellariva", "Digital tailoring: catalogue, 3D configurator and appointments.", "Sartoria digitale: catalogo, configuratore 3D e appuntamenti.", "Bellariva", "Bellariva", 2026 },
                    { 2, null, "codice-su-tela", "This portfolio: a 3D exhibition of my projects.", "Questo portfolio: una mostra 3D dei miei progetti.", "Code on Canvas", "Codice su Tela", 2026 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 1);

            migrationBuilder.DeleteData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 2);
        }
    }
}
