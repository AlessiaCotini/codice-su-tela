// copia dei progetti: si vede finché l'API non risponde
// se cambi un progetto nel database, aggiornalo anche qui
const siteUrl = 'https://sartoria-digitale-frontend.vercel.app'

export const projectsFallback = {
  it: [
    { id: 1, slug: 'bellariva', title: 'Bellariva', summary: 'Sartoria digitale: catalogo, configuratore 3D e appuntamenti.', year: 2026, siteUrl },
    { id: 2, slug: 'codice-su-tela', title: 'Codice su Tela', summary: 'Questo portfolio: una mostra 3D dei miei progetti.', year: 2026, siteUrl: null },
  ],
  en: [
    { id: 1, slug: 'bellariva', title: 'Bellariva', summary: 'Digital tailoring: catalogue, 3D configurator and appointments.', year: 2026, siteUrl },
    { id: 2, slug: 'codice-su-tela', title: 'Code on Canvas', summary: 'This portfolio: a 3D exhibition of my projects.', year: 2026, siteUrl: null },
  ],
}