# Codice su Tela

Il mio portfolio è una mostra in 3D: un soggiorno mid-century da visitare camminando, dove ogni quadro è un mio dipinto e racconta un mio progetto.

**[Visita la mostra](https://codice-su-tela.vercel.app)**

![Il soggiorno con la parete verde, il divano senape e l'angolo caffè](docs/soggiorno.jpg)

*In English: my portfolio is a walkable 3D exhibition. Each painting is my own work and opens one of my projects. Use the EN button to switch language.*

## Cosa si può fare

- **Camminare** cliccando sul pavimento, e guardarsi intorno trascinando
- **Aprire un quadro** per leggere il progetto e visitarne il sito
- **Avvicinarsi a un dipinto** e vedere accendersi la sua lampada
- **Cambiare lingua** tra italiano e inglese
- Visitarla anche **dal telefono**

![La parete principale con tre dipinti](docs/galleria.jpg)

## Com'è fatta

```
React + React Three Fiber  →  API ASP.NET Core  →  PostgreSQL
        Vercel                  Docker su Render       Neon
```

| Parte | Tecnologie |
|---|---|
| Frontend | React 19, Vite, Three.js con React Three Fiber e drei |
| API | C#, ASP.NET Core 10 (Minimal API), Entity Framework Core |
| Database | PostgreSQL, con schema e dati iniziali creati dalle migrazioni |
| Modelli 3D | Blender, esportati in glTF |

## Alcune scelte

- **Leggera sul telefono.** Colori e ombre degli arredi sono stati "cotti" in un'unica texture per oggetto: i draw call degli arredi sono passati da 89 a 20. L'intera pagina pesa circa 4,3 MB.
- **Funziona anche se l'API non risponde.** Il piano gratuito di Render sospende il servizio quando non riceve visite. Il frontend mostra subito una copia locale dei progetti e la sostituisce con i dati dell'API appena arrivano.
- **Entità e DTO separati.** Il database conserva entrambe le lingue, l'API restituisce solo quella richiesta.
- **Nessuna password nel codice.** User Secrets in sviluppo, variabili d'ambiente online. Il CORS accetta solo l'indirizzo del sito.

## Avviarla in locale

Servono .NET 10, Node.js e PostgreSQL.

**API** (porta 5160), dalla cartella principale:

```bash
dotnet tool restore
cd Portfolio.Api
dotnet user-secrets set "ConnectionStrings:Portfolio" "Host=localhost;Database=portfolio;Username=portfolio;Password=LA-TUA-PASSWORD"
dotnet ef database update
dotnet run
```

**Frontend** (porta 5174), in un altro terminale:

```bash
cd frontend
npm install
npm run dev
```

## Prossimi passi

- Una guida con l'intelligenza artificiale, in Python e FastAPI: il manichino all'ingresso risponderà alle domande dei visitatori
- Altri progetti nelle cornici ancora libere

## Crediti

- **Dipinti:** Alessia Cotini. Sono opere originali, per favore non riutilizzarle.
- **Modelli 3D:** realizzati in Blender con l'assistenza di Claude.
- **Immagine per i riflessi:** Lebombo, da [Poly Haven](https://polyhaven.com) (CC0).

---

**Alessia Cotini**, Full Stack Developer · [GitHub](https://github.com/AlessiaCotini)
