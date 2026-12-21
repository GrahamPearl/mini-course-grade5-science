// Offline-safe Limpopo River Basin dataset (aligned to ./images/limpopo-water-cycle-bg.jpg)
window.LIMPOPO_WATER_CYCLE_DATA = {
  meta: {
    id: "limpopo",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Limpopo River Basin (Botswana, South Africa, Zimbabwe & Mozambique)",
    linkedRegionHref: "../vaal/index.html",
    linkedRegionLabel: "Highveld & Vaal Catchment",
    mapHref: "../index.html",
    mapLabel: "Water Cycles in Southern Africa",
    imageSrc: "./images/limpopo-water-cycle-bg.jpg"
  },
  learnerGoals: [
    "Trace how a transboundary river links four Southern African countries to the Indian Ocean.",
    "Explain why sandy riverbeds and weirs affect surface flow during dry months.",
    "Connect bushveld runoff and erosion to water quality in downstream reservoirs."
  ],
  theory: [
    {
      id: "evaporation",
      title: "Evaporation in the Bushveld Lowlands",
      summary: "Warm bushveld temperatures evaporate water from wide bends, sandbars, and small storage weirs.",
      kznExample: "Linked to KZN: Warm eastern air masses support active moisture exchange toward the Indian Ocean.",
      keyPoints: [
        "Open, sun-exposed river stretches lose water steadily in dry weather.",
        "Riparian trees shade banks and reduce local soil drying.",
        "Evaporated vapour feeds regional summer cloud systems."
      ]
    },
    {
      id: "condensation",
      title: "Condensation Over Kopjes & Savanna",
      summary: "Moist air rises over warm bushveld plains and rocky kopjes, cooling into cumulus clouds.",
      kznExample: "Linked to Vaal: Daytime convection builds afternoon clouds across inland catchments.",
      keyPoints: [
        "Warm surface air rises and cools as pressure drops.",
        "Condensation forms droplets that cluster into clouds.",
        "Cloud development varies strongly between wet and dry spells."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation & Variable Summer Rain",
      summary: "Rainfall in the Limpopo basin arrives mainly in summer and can swing between drought and heavy floods.",
      kznExample: "Linked to Orange: Upstream tributary storms strongly control downstream river levels.",
      keyPoints: [
        "Seasonal downpours refill dry channels and sandbars.",
        "Uneven rain creates multi-year wet and dry cycles.",
        "Intense storms can trigger rapid flash runoff."
      ]
    },
    {
      id: "collection",
      title: "Collection, Sandbars & Shared Catchments",
      summary: "Tributaries gather runoff across borders, passing weirs and sandy beds on the way to Mozambique's coast.",
      kznExample: "Linked to Cape: Catchment vegetation helps trap sediment before it reaches river mouths.",
      keyPoints: [
        "Small weirs slow water for local abstraction and gauging.",
        "Sub-surface flow can persist beneath sandy riverbeds.",
        "Shared basins require cooperation across neighbouring countries."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-limpopo-clouds",
      stage: "condensation",
      label: "Bushveld Cumulus Clouds",
      top: 20,
      left: 64,
      zoomScale: 1.65,
      origin: "64% 20%",
      shortNote: "Warm air lifts and condenses over the valley.",
      explanation: "Summer heat drives rising air currents that condense into scattered cumulus clouds above the river corridor."
    },
    {
      id: "hs-limpopo-kopjes",
      stage: "precipitation",
      label: "Rocky Kopjes & Catchment Slopes",
      top: 34,
      left: 36,
      zoomScale: 1.75,
      origin: "36% 34%",
      shortNote: "Outcrops shed rain into feeder streams.",
      explanation: "Granite hills and bushveld slopes channel storm runoff into tributaries feeding the main Limpopo channel."
    },
    {
      id: "hs-limpopo-weir",
      stage: "collection",
      label: "River Weir & Sandbars",
      top: 66,
      left: 39,
      zoomScale: 1.75,
      origin: "39% 66%",
      shortNote: "Low barrier and sand deposits shape river flow.",
      explanation: "A low weir pools water upstream while exposed sandbars show seasonal shifts between low and high discharge."
    },
    {
      id: "hs-limpopo-bend",
      stage: "evaporation",
      label: "Meandering Channel & Evaporation",
      top: 48,
      left: 72,
      zoomScale: 1.7,
      origin: "72% 48%",
      shortNote: "Broad bends expose water to sun and breeze.",
      explanation: "Wide curves lined with bushveld trees exchange heat and moisture with the atmosphere as the river winds eastward."
    }
  ],
  glossaryAddons: [
    {
      word: "Transboundary Basin",
      pronunciation: "tranz-BOUN-duh-ree BAY-sun",
      meaning: "A river catchment shared by two or more countries.",
      definition: "A watershed whose streams and aquifers cross international borders, requiring joint water management."
    },
    {
      word: "Weir",
      pronunciation: "WEER",
      meaning: "A low dam or barrier across a river.",
      definition: "A structure that raises water levels slightly to measure flow, divert water, or create a small pool."
    },
    {
      word: "Sandbar",
      pronunciation: "SAND-bahr",
      meaning: "A ridge of sand built up by flowing water.",
      definition: "Sediment deposited where river speed drops, shifting shape during seasonal floods and dry periods."
    }
  ]
};