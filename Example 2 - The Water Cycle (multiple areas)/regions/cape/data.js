// Offline-safe Western & Eastern Cape dataset (aligned to cape-water-cycle-bg.jpg)
window.CAPE_WATER_CYCLE_DATA = {
  meta: {
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Western & Eastern Cape, South Africa",
    linkedRegionHref: "../kzn/index.html",
    linkedRegionLabel: "KwaZulu-Natal (uMngeni & Indian Ocean)",
    imageSrc: "./images/cape-water-cycle-bg.jpg"
  },
  theory: [
    {
      id: "evaporation",
      title: "Evaporation & Coastal Contrast",
      summary: "Solar heat turns surface water into invisible water vapour, with evaporation rates shaped by ocean temperature and wind.",
      kznExample: "Linked to KZN: Warm Indian Ocean water off Durban drives strong evaporation; along the Cape, cooler Atlantic air slows it compared with warmer Agulhas-influenced bays.",
      keyPoints: [
        "Heat energy from the Sun drives evaporation from oceans, dams, and rivers.",
        "Warmer surface water and steady coastal winds speed up evaporation.",
        "Shallow dams with large surface areas lose more water in hot, dry summers."
      ]
    },
    {
      id: "condensation",
      title: "Condensation & Mountain Uplift",
      summary: "Moist ocean air rises over steep Cape Fold mountains, cools down, and condenses into clouds.",
      kznExample: "Linked to KZN: Just as moist air cools against the uKhahlamba-Drakensberg, Cape frontal clouds build over the Hottentots Holland and Tsitsikamma ranges.",
      keyPoints: [
        "Rising air loses heat and cools in the upper atmosphere.",
        "Water vapour (gas) turns back into tiny liquid water droplets.",
        "Mountain barriers help trap and build thick rain clouds."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation & Seasonal Timing",
      summary: "Heavy cloud droplets fall as rain—mostly in winter across the south-west Cape, and more evenly or in warmer seasons further east.",
      kznExample: "Linked to KZN: KZN relies mainly on summer thunderstorms, whereas Western Cape catchments like Theewaterskloof depend heavily on May–August winter rains.",
      keyPoints: [
        "Precipitation falls when cloud droplets become too heavy to stay suspended.",
        "Rainfall seasons vary across South African provinces.",
        "Mountain rain refills reservoirs and feeds upland rivers before dry periods."
      ]
    },
    {
      id: "collection",
      title: "Collection, Runoff & Estuaries",
      summary: "Water flows downhill via surface runoff into storage dams, winding rivers, and tidal estuaries before returning to the sea.",
      kznExample: "Linked to KZN: Compare Theewaterskloof Dam, the Berg River, and Cape estuaries with KZN's Inanda Dam, uMngeni River, and Durban coastline.",
      keyPoints: [
        "Surface runoff flows from high mountain peaks into valleys and dams.",
        "Dams store fresh water for drinking, vineyards, and farms during dry summers.",
        "Estuaries connect fresh river water back to the salty ocean."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-cape-evaporation",
      stage: "evaporation",
      label: "Ocean Mist & Evaporation",
      top: 40,
      left: 88,
      zoomScale: 1.7,
      origin: "88% 40%",
      shortNote: "Solar heat lifts moisture from the sea.",
      explanation: "Sunlight warms the ocean surface along the Cape coastline, turning liquid seawater into invisible water vapour and coastal mist that winds carry inland."
    },
    {
      id: "hs-cape-clouds",
      stage: "condensation",
      label: "Mountain Clouds (Condensation)",
      top: 17,
      left: 42,
      zoomScale: 1.65,
      origin: "42% 17%",
      shortNote: "Moist air cools into thick clouds.",
      explanation: "As humid sea air is pushed upward over the rugged Cape Fold mountains, it cools and condenses from water vapour (gas) into tiny liquid droplets forming clouds."
    },
    {
      id: "hs-cape-peaks",
      stage: "precipitation",
      label: "Cape Fold Mountain Rain",
      top: 32,
      left: 20,
      zoomScale: 1.75,
      origin: "20% 32%",
      shortNote: "Winter fronts drop rain on steep peaks.",
      explanation: "Winter cold fronts release heavy rain onto the high sandstone peaks, feeding mountain streams and soaking into fynbos slopes."
    },
    {
      id: "hs-cape-dam",
      stage: "collection",
      label: "Inland Storage Dam",
      top: 72,
      left: 28,
      zoomScale: 1.75,
      origin: "28% 72%",
      shortNote: "Collects runoff for dry summers.",
      explanation: "Similar to Theewaterskloof Dam, this reservoir holds back mountain runoff behind a dam wall to supply towns, farms, and vineyards all year round."
    },
    {
      id: "hs-cape-estuary",
      stage: "collection",
      label: "River & Coastal Estuary",
      top: 73,
      left: 77,
      zoomScale: 1.75,
      origin: "77% 73%",
      shortNote: "Fresh river water rejoins the ocean.",
      explanation: "Excess water winds down the valley river and flows through the sandy coastal estuary back into the ocean, ready to evaporate and restart the cycle."
    }
  ],
  glossaryAddons: [
    {
      word: "Catchment Area",
      pronunciation: "KACH-muhnt AIR-ee-uh",
      meaning: "Land that collects rain for a river or dam.",
      definition: "The geographic area from which surface runoff drains into a common river, dam, wetland, or sea."
    },
    {
      word: "Estuary",
      pronunciation: "ES-tyoo-ree",
      meaning: "Where a river meets the salty sea.",
      definition: "A tidal coastal body of water where fresh river runoff mixes with seawater."
    },
    {
      word: "Salinity",
      pronunciation: "suh-LIN-i-tee",
      meaning: "How salty water is.",
      definition: "The concentration of dissolved mineral salts in water, influenced by geology and evaporation."
    }
  ]
};