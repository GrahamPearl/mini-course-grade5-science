// Offline-safe Zambezi River Basin dataset (aligned to ./images/zambezi-water-cycle-bg.jpg)
window.ZAMBEZI_WATER_CYCLE_DATA = {
  meta: {
    id: "zambezi",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Zambezi River Basin (Southern Africa's Largest Transboundary System)",
    linkedRegionHref: "../okavango/index.html",
    linkedRegionLabel: "Okavango Delta",
    mapHref: "../index.html",
    mapLabel: "Water Cycles in Southern Africa",
    imageSrc: "./images/zambezi-water-cycle-bg.jpg"
  },
  learnerGoals: [
    "Trace how a major river links broad upstream channels, waterfall spray, and large reservoirs.",
    "Explain how waterfall mist increases localized evaporation and supports rainforest microclimates.",
    "Compare natural riverine storage with large-scale reservoir regulation."
  ],
  theory: [
    {
      id: "evaporation",
      title: "Evaporation, Spray Plumes & Mist",
      summary: "Turbulent waterfalls break liquid water into fine spray, boosting evaporation and feeding lush riverine mist.",
      kznExample: "Linked to KZN: High humidity and warm temperatures accelerate moisture return to the atmosphere.",
      keyPoints: [
        "Cascading water creates huge surface area for rapid evaporation.",
        "Rising mist keeps gorge vegetation green even in drier months.",
        "Reservoirs also lose water to evaporation across wide surfaces."
      ]
    },
    {
      id: "condensation",
      title: "Condensation & Tropical Cloud Decks",
      summary: "Moisture-laden air rises above the gorge and forest canopy, condensing into towering clouds.",
      kznExample: "Linked to Vaal: Strong solar heating drives convective cloud growth over the basin.",
      keyPoints: [
        "High evaporation supplies abundant water vapour for uplift.",
        "Cooling air condenses vapour into dense cumulus formations.",
        "Cloud cover helps regulate daytime temperatures."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation & Catchment Flood Waves",
      summary: "Heavy seasonal rains across upstream plateaus generate large flood waves that travel through the gorge system.",
      kznExample: "Linked to Okavango: Regional rainfall seasonality governs flood timing across neighbouring basins.",
      keyPoints: [
        "Seasonal rain refills headwaters, floodplains, and tributaries.",
        "Runoff volume varies sharply between wet and dry seasons.",
        "Catchment protection limits sediment transport downstream."
      ]
    },
    {
      id: "collection",
      title: "Collection, Gorges & Reservoirs",
      summary: "Water moves from wide upper channels through steep basalt gorges into large reservoirs for storage and power.",
      kznExample: "Linked to Orange: Large dams regulate seasonal flows for electricity and downstream communities.",
      keyPoints: [
        "Upper river braids narrow into steep, high-energy gorges.",
        "Reservoirs store high flows to smooth out dry-season supply.",
        "Controlled releases balance hydropower, ecology, and navigation."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-zambezi-clouds",
      stage: "condensation",
      label: "Cumulus Clouds Above the Basin",
      top: 19,
      left: 33,
      zoomScale: 1.65,
      origin: "33% 19%",
      shortNote: "Moist air cools into broad cumulus clouds.",
      explanation: "Evaporated river and spray moisture rises into the sky, forming cumulus clouds over the plateau."
    },
    {
      id: "hs-zambezi-river",
      stage: "collection",
      label: "Upper River & Island Channels",
      top: 52,
      left: 20,
      zoomScale: 1.7,
      origin: "20% 52%",
      shortNote: "Wide river braids gather upstream flow.",
      explanation: "Forest-lined channels and islands carry large volumes of water toward the waterfall lip."
    },
    {
      id: "hs-zambezi-falls",
      stage: "evaporation",
      label: "Waterfall Gorge & Spray Plume",
      top: 44,
      left: 61,
      zoomScale: 1.8,
      origin: "61% 44%",
      shortNote: "Plunging water creates mist and rapid evaporation.",
      explanation: "Water drops into the basalt gorge, sending up tall spray plumes that boost local evaporation and mist."
    },
    {
      id: "hs-zambezi-reservoir",
      stage: "precipitation",
      label: "Reservoir & Downstream Storage",
      top: 39,
      left: 85,
      zoomScale: 1.7,
      origin: "85% 39%",
      shortNote: "Large basin stores runoff for steady release.",
      explanation: "Downstream impoundments hold seasonal inflows from precipitation and runoff to support power generation and water security."
    }
  ],
  glossaryAddons: [
    {
      word: "Basalt Gorge",
      pronunciation: "buh-SAHLT GORJ",
      meaning: "A deep, steep-sided valley carved through hard volcanic rock.",
      definition: "A narrow canyon formed as high-energy river flow erodes fractures in dense basalt bedrock."
    },
    {
      word: "Spray Plume",
      pronunciation: "SPRAY PLOOM",
      meaning: "A rising column of fine water droplets thrown up by waterfalls.",
      definition: "Aerosolized water mist generated at waterfall plunge pools that increases local humidity and evaporation."
    },
    {
      word: "Hydropower",
      pronunciation: "HY-droh-pow-er",
      meaning: "Electricity generated from moving or falling water.",
      definition: "Renewable energy produced as controlled river flow turns turbines from reservoirs or elevation drops."
    }
  ]
};