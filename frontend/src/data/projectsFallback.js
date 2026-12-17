// copia dei progetti: si vede finché l'API non risponde
// se cambi un progetto nel database, aggiornalo anche qui
export const projectsFallback = {
  it: [
    {
      id: 1,
      slug: "bellariva",
      title: "Bellariva",
      summary: "Sartoria digitale: catalogo, configuratore 3D e appuntamenti.",
      year: 2026,
      description: "Ordinare un capo su misura di solito vuol dire andare in negozio senza poter vedere prima il risultato. Con Bellariva il cliente sceglie tessuto, colore e dettagli e vede il capo su un manichino 3D con le sue misure. La sarta gestisce tutto il resto da un'area dedicata. È il progetto finale del mio master in Epicode, sviluppato da sola dall'idea al deploy.",
      features: [
        "Configuratore di capi e accessori con manichino 3D",
        "Chat in tempo reale tra cliente e sarta, una per ogni ordine",
        "Gestionale con calendario, ordini, acconti, saldi e magazzino",
        "Quattro ruoli con permessi diversi"
      ],
      challenge: "Far somigliare il manichino a chi lo usa. Ingrandirlo tutto insieme non bastava: il codice ridimensiona le singole parti dello scheletro 3D in base alle misure del cliente.",
      tech: [
        "React",
        "Redux Toolkit",
        "Three.js",
        "Java",
        "Spring Boot",
        "Spring Security",
        "WebSocket",
        "PostgreSQL"
      ],
      siteUrl: "https://sartoria-digitale-frontend.vercel.app",
      repoUrl: "https://github.com/AlessiaCotini/sartoria-digitale-frontend",
      apiRepoUrl: "https://github.com/AlessiaCotini/sartoria-digitale-backend"
    },
    {
      id: 2,
      slug: "codice-su-tela",
      title: "Codice su Tela",
      summary: "Questo portfolio: una mostra 3D dei miei progetti.",
      year: 2026,
      description: "Volevo un portfolio che mostrasse insieme le due cose che faccio: dipingere e programmare. È una stanza in 3D da visitare camminando, dove i miei quadri aprono i miei progetti. L'ho usata anche per imparare C# e .NET partendo da Java, con Claude come tutor per il codice e come aiuto per i modelli 3D in Blender.",
      features: [
        "Stanza 3D da esplorare da computer e da telefono",
        "Lampade che si accendono quando ti avvicini ai quadri",
        "Testi in italiano e in inglese forniti dall'API",
        "Copia locale dei progetti se l'API non risponde"
      ],
      challenge: "Renderla leggera per i telefoni. Colori e ombre degli arredi sono calcolati una volta sola in Blender e salvati nelle texture: i draw call degli arredi sono passati da 89 a 20.",
      tech: [
        "React",
        "Three.js",
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "PostgreSQL",
        "Docker",
        "Blender"
      ],
      siteUrl: null,
      repoUrl: "https://github.com/AlessiaCotini/codice-su-tela",
      apiRepoUrl: null
    },
    {
      id: 3,
      slug: "ecobio",
      title: "Ecobio",
      summary: "Il sito di un negozio di saponi alla spina a Roma.",
      year: 2026,
      description: "Un negozio ecosostenibile aveva bisogno di un sito per farsi trovare e raccontare i suoi prodotti. Ho seguito tutto il lavoro per un cliente reale: mockup in Figma, logo disegnato a mano e sviluppo.",
      features: [
        "Prodotti divisi per categoria",
        "Modulo di contatto via email e pulsante WhatsApp",
        "Mappa del negozio con Google Maps",
        "Cookie banner e pagine legali",
      ],
      challenge: "Conciliare le richieste del cliente con quello che, secondo me, era più funzionale.",
      tech: [
        "React",
        "Vite",
        "Bootstrap",
        "React Router",
        "EmailJS",
        "Figma",
      ],
      siteUrl: "https://www.ecobiofficial.it",
      repoUrl: null,
      apiRepoUrl: null,
    },
  ],
  en: [
    {
      id: 1,
      slug: "bellariva",
      title: "Bellariva",
      summary: "Digital tailoring: catalogue, 3D configurator and appointments.",
      year: 2026,
      description: "Ordering a made-to-measure garment usually means visiting a shop without seeing the result first. With Bellariva, customers choose fabric, colour and details and see the garment on a 3D mannequin with their own measurements. The tailor runs everything else from a dedicated area. It is the final project of my Epicode master's, built on my own from idea to deployment.",
      features: [
        "Garment and accessory configurator with a 3D mannequin",
        "Real-time chat between customer and tailor, one per order",
        "Back office with calendar, orders, deposits, balances and stock",
        "Four roles with different permissions"
      ],
      challenge: "Making the mannequin resemble the person using it. Scaling the whole model was not enough: the code resizes individual parts of the 3D skeleton from the customer's measurements.",
      tech: [
        "React",
        "Redux Toolkit",
        "Three.js",
        "Java",
        "Spring Boot",
        "Spring Security",
        "WebSocket",
        "PostgreSQL"
      ],
      siteUrl: "https://sartoria-digitale-frontend.vercel.app",
      repoUrl: "https://github.com/AlessiaCotini/sartoria-digitale-frontend",
      apiRepoUrl: "https://github.com/AlessiaCotini/sartoria-digitale-backend"
    },
    {
      id: 2,
      slug: "codice-su-tela",
      title: "Code on Canvas",
      summary: "This portfolio: a 3D exhibition of my projects.",
      year: 2026,
      description: "I wanted a portfolio that showed the two things I do together: painting and coding. It is a 3D room you can walk through, where my paintings open my projects. I also used it to learn C# and .NET coming from Java, with Claude as a coding tutor and as support for the 3D models in Blender.",
      features: [
        "3D room to explore on desktop and mobile",
        "Lamps that light up as you approach the paintings",
        "Italian and English content served by the API",
        "Local copy of the projects when the API is unavailable"
      ],
      challenge: "Making it light enough for phones. Furniture colours and shadows are computed once in Blender and stored in textures, taking the furniture from 89 draw calls down to 20.",
      tech: [
        "React",
        "Three.js",
        "C#",
        "ASP.NET Core",
        "Entity Framework Core",
        "PostgreSQL",
        "Docker",
        "Blender"
      ],
      siteUrl: null,
      repoUrl: "https://github.com/AlessiaCotini/codice-su-tela",
      apiRepoUrl: null
    },
    {
      id: 3,
      slug: "ecobio",
      title: "Ecobio",
      summary: "The website of a refill soap shop in Rome.",
      year: 2026,
      description: "An eco-friendly shop needed a website to be found and to present its products. I handled the whole job for a real client: Figma mockup, hand-drawn logo and development.",
      features: [
        "Products grouped by category",
        "Email contact form and WhatsApp button",
        "Shop location with Google Maps",
        "Cookie banner and legal pages",
      ],
      challenge: "Balancing what the client asked for with what I believed would work better.",
      tech: [
        "React",
        "Vite",
        "Bootstrap",
        "React Router",
        "EmailJS",
        "Figma",
      ],
      siteUrl: "https://www.ecobiofficial.it",
      repoUrl: null,
      apiRepoUrl: null,
    },
  ],
}
