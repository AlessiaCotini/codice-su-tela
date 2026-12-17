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
                DescriptionIt = "Ordinare un capo su misura di solito vuol dire andare in negozio senza poter vedere prima il risultato. Con Bellariva il cliente sceglie tessuto, colore e dettagli e vede il capo su un manichino 3D con le sue misure. La sarta gestisce tutto il resto da un'area dedicata. È il progetto finale del mio master in Epicode, sviluppato da sola dall'idea al deploy.",
                DescriptionEn = "Ordering a made-to-measure garment usually means visiting a shop without seeing the result first. With Bellariva, customers choose fabric, colour and details and see the garment on a 3D mannequin with their own measurements. The tailor runs everything else from a dedicated area. It is the final project of my Epicode master's, built on my own from idea to deployment.",
                FeaturesIt =
                [
                    "Configuratore di capi e accessori con manichino 3D",
                    "Chat in tempo reale tra cliente e sarta, una per ogni ordine",
                    "Gestionale con calendario, ordini, acconti, saldi e magazzino",
                    "Quattro ruoli con permessi diversi"
                ],
                FeaturesEn =
                [
                    "Garment and accessory configurator with a 3D mannequin",
                    "Real-time chat between customer and tailor, one per order",
                    "Back office with calendar, orders, deposits, balances and stock",
                    "Four roles with different permissions"
                ],
                ChallengeIt = "Far somigliare il manichino a chi lo usa. Ingrandirlo tutto insieme non bastava: il codice ridimensiona le singole parti dello scheletro 3D in base alle misure del cliente.",
                ChallengeEn = "Making the mannequin resemble the person using it. Scaling the whole model was not enough: the code resizes individual parts of the 3D skeleton from the customer's measurements.",
                Tech = ["React", "Redux Toolkit", "Three.js", "Java", "Spring Boot", "Spring Security", "WebSocket", "PostgreSQL"],
                SiteUrl = "https://sartoria-digitale-frontend.vercel.app",
                RepoUrl = "https://github.com/AlessiaCotini/sartoria-digitale-frontend",
                ApiRepoUrl = "https://github.com/AlessiaCotini/sartoria-digitale-backend"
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
                DescriptionIt = "Volevo un portfolio che mostrasse insieme le due cose che faccio: dipingere e programmare. È una stanza in 3D da visitare camminando, dove i miei quadri aprono i miei progetti. L'ho usata anche per imparare C# e .NET partendo da Java, con Claude come tutor per il codice e come aiuto per i modelli 3D in Blender.",
                DescriptionEn = "I wanted a portfolio that showed the two things I do together: painting and coding. It is a 3D room you can walk through, where my paintings open my projects. I also used it to learn C# and .NET coming from Java, with Claude as a coding tutor and as support for the 3D models in Blender.",
                FeaturesIt =
                [
                    "Stanza 3D da esplorare da computer e da telefono",
                    "Lampade che si accendono quando ti avvicini ai quadri",
                    "Testi in italiano e in inglese forniti dall'API",
                    "Copia locale dei progetti se l'API non risponde"
                ],
                FeaturesEn =
                [
                    "3D room to explore on desktop and mobile",
                    "Lamps that light up as you approach the paintings",
                    "Italian and English content served by the API",
                    "Local copy of the projects when the API is unavailable"
                ],
                ChallengeIt = "Renderla leggera per i telefoni. Colori e ombre degli arredi sono calcolati una volta sola in Blender e salvati nelle texture: i draw call degli arredi sono passati da 89 a 20.",
                ChallengeEn = "Making it light enough for phones. Furniture colours and shadows are computed once in Blender and stored in textures, taking the furniture from 89 draw calls down to 20.",
                Tech = ["React", "Three.js", "C#", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "Docker", "Blender"],
                SiteUrl = null,
                RepoUrl = "https://github.com/AlessiaCotini/codice-su-tela",
                ApiRepoUrl = null
            },
            new Project
            {
                Id = 3,
                Slug = "ecobio",
                TitleIt = "Ecobio",
                TitleEn = "Ecobio",
                SummaryIt = "Il sito di un negozio di saponi alla spina a Roma.",
                SummaryEn = "The website of a refill soap shop in Rome.",
                Year = 2026,
                DescriptionIt = "Un negozio ecosostenibile aveva bisogno di un sito per farsi trovare e raccontare i suoi prodotti. Ho seguito tutto il lavoro per un cliente reale: mockup in Figma, logo disegnato a mano e sviluppo.",
                DescriptionEn = "An eco-friendly shop needed a website to be found and to present its products. I handled the whole job for a real client: Figma mockup, hand-drawn logo and development.",
                FeaturesIt =
                [
                    "Prodotti divisi per categoria",
                    "Modulo di contatto via email e pulsante WhatsApp",
                    "Mappa del negozio con Google Maps",
                    "Cookie banner e pagine legali"
                ],
                FeaturesEn =
                [
                    "Products grouped by category",
                    "Email contact form and WhatsApp button",
                    "Shop location with Google Maps",
                    "Cookie banner and legal pages"
                ],
                ChallengeIt = "Conciliare le richieste del cliente con quello che, secondo me, era più funzionale.",
                ChallengeEn = "Balancing what the client asked for with what I believed would work better.",
                Tech = ["React", "Vite", "Bootstrap", "React Router", "EmailJS", "Figma"],
                SiteUrl = "https://www.ecobiofficial.it",
                RepoUrl = null,
                ApiRepoUrl = null
            }
        );
    }
}

