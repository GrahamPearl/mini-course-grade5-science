window.BiomeData = {
  curriculum: "CAPS Grade 3–4 • Life & Living (7 Life Processes, Plant Structures, Habitats)",
  soils: {
    loam: { name: "Loam", drainFactor: 1.0, retention: 0.85, colorTop: "#4b3621", colorMid: "#6f4e37" },
    sandy: { name: "Sandy", drainFactor: 1.8, retention: 0.42, colorTop: "#c2a878", colorMid: "#a68b5b" },
    clay: { name: "Clay", drainFactor: 0.35, retention: 1.25, colorTop: "#8b4513", colorMid: "#6b3410" }
  },
  planters: [
    {
      id: "maize",
      label: "Maize (Grassland / Farm)",
      x: -7.2,
      waterNeed: 0.65,
      camera: { pos: [-7.2, 6.5, 13], target: [-7.2, 1.5, 0] },
      prompt: "Maize grows deep fibrous roots for water and tall leaves to capture sunlight for food-making."
    },
    {
      id: "protea",
      label: "Protea (Fynbos Biome)",
      x: 0.0,
      waterNeed: 0.45,
      camera: { pos: [0.0, 6.5, 13], target: [0.0, 1.5, 0] },
      prompt: "Fynbos Proteas thrive in sandy, nutrient-poor soil and rely on pollinators (bees & sunbirds) to reproduce."
    },
    {
      id: "succulent",
      label: "Aloe (Karoo / Dry Biome)",
      x: 7.2,
      waterNeed: 0.25,
      camera: { pos: [7.2, 6.5, 13], target: [7.2, 1.5, 0] },
      prompt: "Aloe stores water inside thick fleshy leaves so it can survive long dry periods in the Karoo."
    }
  ],
  lifeProcesses: [
    { title: "1. Movement", note: "Shoots bend toward sunlight (phototropism)", pos: [-7.2, 4.2, 0] },
    { title: "2. Nutrition", note: "Leaves make food using sunlight & water", pos: [0, 4.8, 0] },
    { title: "3. Growth", note: "Roots anchor down & stems grow taller", pos: [7.2, 3.8, 0] },
    { title: "4. Reproduction", note: "Flowers attract bees for pollination", pos: [0, 2.5, 1.6] },
    { title: "5. Excretion", note: "Leaves release water vapour (transpiration)", pos: [-7.2, 2.4, 1.4] },
    { title: "6. Sensitivity", note: "Roots sense gravity & moisture direction", pos: [0, -1.8, 2.4] },
    { title: "7. Respiration", note: "Plant cells release energy from food", pos: [7.2, -1.5, 2.4] }
  ]
};
