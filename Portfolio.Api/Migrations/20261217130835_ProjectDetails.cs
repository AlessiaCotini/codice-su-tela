using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Portfolio.Api.Migrations
{
    /// <inheritdoc />
    public partial class ProjectDetails : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "ApiRepoUrl",
                table: "Projects",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string>(
                name: "ChallengeEn",
                table: "Projects",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "ChallengeIt",
                table: "Projects",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DescriptionEn",
                table: "Projects",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string>(
                name: "DescriptionIt",
                table: "Projects",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<string[]>(
                name: "FeaturesEn",
                table: "Projects",
                type: "text[]",
                nullable: false,
                defaultValue: new string[0]);

            migrationBuilder.AddColumn<string[]>(
                name: "FeaturesIt",
                table: "Projects",
                type: "text[]",
                nullable: false,
                defaultValue: new string[0]);

            migrationBuilder.AddColumn<string>(
                name: "RepoUrl",
                table: "Projects",
                type: "text",
                nullable: true);

            migrationBuilder.AddColumn<string[]>(
                name: "Tech",
                table: "Projects",
                type: "text[]",
                nullable: false,
                defaultValue: new string[0]);

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 1,
                columns: new[] { "ApiRepoUrl", "ChallengeEn", "ChallengeIt", "DescriptionEn", "DescriptionIt", "FeaturesEn", "FeaturesIt", "RepoUrl", "Tech" },
                values: new object[] { "https://github.com/AlessiaCotini/sartoria-digitale-backend", "Making the mannequin resemble the person using it. Scaling the whole model was not enough: the code resizes individual parts of the 3D skeleton from the customer's measurements.", "Far somigliare il manichino a chi lo usa. Ingrandirlo tutto insieme non bastava: il codice ridimensiona le singole parti dello scheletro 3D in base alle misure del cliente.", "Ordering a made-to-measure garment usually means visiting a shop without seeing the result first. With Bellariva, customers choose fabric, colour and details and see the garment on a 3D mannequin with their own measurements. The tailor runs everything else from a dedicated area. It is the final project of my Epicode master's, built on my own from idea to deployment.", "Ordinare un capo su misura di solito vuol dire andare in negozio senza poter vedere prima il risultato. Con Bellariva il cliente sceglie tessuto, colore e dettagli e vede il capo su un manichino 3D con le sue misure. La sarta gestisce tutto il resto da un'area dedicata. È il progetto finale del mio master in Epicode, sviluppato da sola dall'idea al deploy.", new[] { "Garment and accessory configurator with a 3D mannequin", "Real-time chat between customer and tailor, one per order", "Back office with calendar, orders, deposits, balances and stock", "Four roles with different permissions" }, new[] { "Configuratore di capi e accessori con manichino 3D", "Chat in tempo reale tra cliente e sarta, una per ogni ordine", "Gestionale con calendario, ordini, acconti, saldi e magazzino", "Quattro ruoli con permessi diversi" }, "https://github.com/AlessiaCotini/sartoria-digitale-frontend", new[] { "React", "Redux Toolkit", "Three.js", "Java", "Spring Boot", "Spring Security", "WebSocket", "PostgreSQL" } });

            migrationBuilder.UpdateData(
                table: "Projects",
                keyColumn: "Id",
                keyValue: 2,
                columns: new[] { "ApiRepoUrl", "ChallengeEn", "ChallengeIt", "DescriptionEn", "DescriptionIt", "FeaturesEn", "FeaturesIt", "RepoUrl", "Tech" },
                values: new object[] { null, "Making it light enough for phones. Furniture colours and shadows are computed once in Blender and stored in textures, taking the furniture from 89 draw calls down to 20.", "Renderla leggera per i telefoni. Colori e ombre degli arredi sono calcolati una volta sola in Blender e salvati nelle texture: i draw call degli arredi sono passati da 89 a 20.", "I wanted a portfolio that showed the two things I do together: painting and coding. It is a 3D room you can walk through, where my paintings open my projects. I also used it to learn C# and .NET coming from Java, with Claude as a coding tutor and as support for the 3D models in Blender.", "Volevo un portfolio che mostrasse insieme le due cose che faccio: dipingere e programmare. È una stanza in 3D da visitare camminando, dove i miei quadri aprono i miei progetti. L'ho usata anche per imparare C# e .NET partendo da Java, con Claude come tutor per il codice e come aiuto per i modelli 3D in Blender.", new[] { "3D room to explore on desktop and mobile", "Lamps that light up as you approach the paintings", "Italian and English content served by the API", "Local copy of the projects when the API is unavailable" }, new[] { "Stanza 3D da esplorare da computer e da telefono", "Lampade che si accendono quando ti avvicini ai quadri", "Testi in italiano e in inglese forniti dall'API", "Copia locale dei progetti se l'API non risponde" }, "https://github.com/AlessiaCotini/codice-su-tela", new[] { "React", "Three.js", "C#", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "Docker", "Blender" } });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "ApiRepoUrl",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "ChallengeEn",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "ChallengeIt",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "DescriptionEn",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "DescriptionIt",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "FeaturesEn",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "FeaturesIt",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "RepoUrl",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "Tech",
                table: "Projects");
        }
    }
}
