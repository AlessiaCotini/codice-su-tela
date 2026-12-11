const P = Math.PI

export const paintingSpots = [
  // 1. il progetto principale: al centro sopra la credenza
  { position: [0, 2.0, -5.99], scale: 1.4 },
  // 2-3. ai lati, simmetrici, sulla stessa linea
  { position: [-3.6, 1.65, -5.99], scale: 1.1 },
  { position: [3.6, 1.65, -5.99], scale: 1.1 },
  // 4. sulla parete sud, sopra l'angolo caffè
  { position: [4.5, 2.1, 5.99], rotation: [0, P, 0], scale: 1 },
]