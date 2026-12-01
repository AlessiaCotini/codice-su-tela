const P = Math.PI

export const furniture = [
  // soggiorno
  { url: '/models/sofa.glb', position: [0, 0, 4.85], rotation: [0, P, 0] },
  { url: '/models/coffee_table.glb', position: [0, 0, 3.25] },
  { url: '/models/pendant_lamp.glb', position: [0, 3.3, 3.25] },

  // parete nord: credenza sotto Bellariva
  { url: '/models/sideboard.glb', position: [0, 0, -5.74] },
  { url: '/models/trailing_plant.glb', position: [1.05, 0.915, -5.6] },

  // angolo lettura (ovest)
  { url: '/models/lounge_chair.glb', position: [-6.6, 0, 1.3], rotation: [0, 1.2, 0] },
  { url: '/models/ottoman.glb', position: [-5.7, 0, 1.65] },
  { url: '/models/arc_lamp.glb', position: [-7.4, 0, 0.6] },

  // postazione di pittura (vicino alle finestre)
  { url: '/models/painting_station.glb', position: [6.1, 0, -1.7], rotation: [0, -P / 2, 0] },

  // angolo caffè e frigo (sud-est)
  { url: '/models/coffee_station.glb', position: [4.5, 0, 5.68], rotation: [0, P, 0] },
  { url: '/models/fridge.glb', position: [6.55, 0, 5.62], rotation: [0, P, 0] },

  // la guida
  { url: '/models/mannequin.glb', position: [2.7, 0, 0.4] },

  // piante
  { url: '/models/plant_terracotta.glb', position: [7.45, 0, -0.2], scale: 1.1 },
  { url: '/models/plant_terracotta.glb', position: [-7.45, 0, -5.45], scale: 1.45 },
  { url: '/models/plant_terracotta.glb', position: [-3.2, 0, 5.45], scale: 1 },
  { url: '/models/plant_cream.glb', position: [-7.4, 0, 5.3], scale: 1.3 },
  { url: '/models/plant_cream.glb', position: [-2.25, 0, -5.5], scale: 0.8 },
  { url: '/models/plant_green.glb', position: [5.6, 0, -5.45], scale: 0.95 },
  { url: '/models/plant_green.glb', position: [-1.85, 0, 5.55], scale: 0.75 },
  { url: '/models/plant_green.glb', position: [-7.45, 0, -2.6], scale: 1.15 },
  { url: '/models/plant_mustard.glb', position: [7.45, 0, -5.4], scale: 1 },
  { url: '/models/plant_mustard.glb', position: [1.85, 0, 5.55], scale: 0.75 },
]