const P = Math.PI

 export const paintingSpots = [
  // 1. Bellariva: al centro sopra la credenza
  { position: [0, 2.0, -5.99], scale: 1.4 },
  // 2. Codice su Tela: a sinistra
  { position: [-3.6, 1.65, -5.99], scale: 1.1 },
  // 3. Ecobio: a destra
  { position: [3.6, 1.65, -5.99], scale: 1.1 },
  // 4. cornice libera: parete sud, sopra l'angolo caffè
  { position: [4.5, 2.1, 5.99], rotation: [0, P, 0], scale: 1, emptyImage: '/paintings/vaso.jpg' },
  // 5. cornice libera: parete sud, a lato del divano
  { position: [-5.3, 1.75, 5.99], rotation: [0, P, 0], scale: 1.1, emptyImage: '/paintings/gatto-dorme.jpg' },
]