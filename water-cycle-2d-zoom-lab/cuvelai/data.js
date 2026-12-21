// Offline-safe Cuvelai-Etosha Basin dataset (aligned to ./images/cuvelai-water-cycle-bg.jpg)
window.CUVELAI_WATER_CYCLE_DATA = {
  meta: {
    id: "cuvelai",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Cuvelai–Etosha Basin (Southern Angola & Northern Namibia)",
    linkedRegionHref: "../okavango/index.html",
    linkedRegionLabel: "Okavango Delta (Inland Basin)",
    mapHref: "../index.html",
    mapLabel: "Water Cycles in Southern Africa",
    imageSrc: "./images/cuvelai-water-cycle-bg.jpg"
  },
  learnerGoals: [
    "Explain how seasonal oshana channels carry floodwater across a flat, semi-arid basin.",
    "Describe what happens to minerals and salts when shallow pan water evaporates.",
    "Compare ephemeral wetland storage in Cuvelai-Etosha with perennial dams and coastal rivers."
  ],
  theory: [
    {
      id: "evaporation",
      title: "Evaporation & Salt Pan Concentration",
      summary: "Intense sun and dry winds rapidly evaporate shallow pan and oshana water, leaving mineral crusts across the basin floor.",
      kznExample: "Linked to Okavango & Orange: Like the dry outer margins of the Okavango Delta, evaporation dominates the water balance in northern Namibia.",
      keyPoints: [
        "Shallow sheets of water heat up fast and evaporate quickly.",
        "Evaporation leaves dissolved salts behind on pan surfaces.",
        "Moisture returns to the sky as invisible water vapour."
      ],
      misconception: "Salt evaporates with water—no, salt stays behind on the pan floor while pure water vapour rises."
    },
    {
      id: "condensation",
      title: "Condensation & Convective Cloud Buildup",
      summary: "Warm moist air rises over the savanna and cools into cumulus cloud banks.",
      kznExample: "Linked to Vaal: Daytime heating fuels upward convection that builds scattered clouds across the interior.",
      keyPoints: [
        "Rising warm air cools at higher altitudes.",
        "Vapour condenses into tiny droplets forming bright cloud tops.",
        "Cloud cover briefly shades parts of the basin from peak heat."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation & Seasonal Oshana Flows",
      summary: "Summer rainfall in southern Angola and northern Namibia triggers brief, wide-spreading flood pulses.",
      kznExample: "Linked to KZN: Like KZN's summer season, Cuvelai depends on warm-month rain rather than winter fronts.",
      keyPoints: [
        "Rain falls in concentrated seasonal spells.",
        "Upstream Angolan showers feed downstream Namibian channels.",
        "Rainfall timing controls farming and grazing calendars."
      ]
    },
    {
      id: "collection",
      title: "Collection, Oshanas & Endorheic Pans",
      summary: "Water spreads through shallow grass-lined oshana channels and collects in terminal pans rather than reaching the ocean.",
      kznExample: "Linked to Cape & Vaal: Unlike coastal catchments with estuaries, water here ends in pans, soil infiltration, or evaporation.",
      keyPoints: [
        "Oshanas distribute water gently across flat terrain.",
        "Part of the flow infiltrates sandy soil and supports local wells.",
        "Terminal pans hold temporary seasonal water."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-cuvelai-clouds",
      stage: "condensation",
      label: "Cumulus Cloud Bank",
      top: 20,
      left: 48,
      zoomScale: 1.65,
      origin: "48% 20%",
      shortNote: "Rising warm air condenses into clouds.",
      explanation: "Convective uplift over the semi-arid basin forms cumulus clouds that drive future rain pulses."
    },
    {
      id: "hs-cuvelai-oshana",
      stage: "collection",
      label: "Oshana Flood Channel",
      top: 63,
      left: 58,
      zoomScale: 1.75,
      origin: "58% 63%",
      shortNote: "Shallow seasonal channel moves water across the plain.",
      explanation: "Flat gradient channels spread floodwater across grasslands, recharging shallow aquifers and supporting wildlife."
    },
    {
      id: "hs-cuvelai-savanna",
      stage: "precipitation",
      label: "Camelthorn Savanna & Infiltration",
      top: 52,
      left: 24,
      zoomScale: 1.7,
      origin: "24% 52%",
      shortNote: "Rainwater soaks into sandy margins and feeds trees.",
      explanation: "Deep-rooted trees and sandy soils capture a share of seasonal rain before runoff slows."
    },
    {
      id: "hs-cuvelai-pan",
      stage: "evaporation",
      label: "Salt Pan Margin & Evaporation",
      top: 38,
      left: 78,
      zoomScale: 1.75,
      origin: "78% 38%",
      shortNote: "Rapid evaporation leaves bright mineral flats.",
      explanation: "Where shallow water spreads thin over the pan edge, heat drives fast evaporation and leaves reflective salt crusts."
    }
  ],
  glossaryAddons: [
    {
      word: "Oshana",
      pronunciation: "oh-SHAH-nah",
      meaning: "A shallow, seasonal flood channel in northern Namibia and southern Angola.",
      definition: "Wide, flat drainage pathways that carry rainwater gently across semi-arid plains during wet seasons."
    },
    {
      word: "Ephemeral",
      pronunciation: "eh-FEM-er-ul",
      meaning: "Lasting for only a short time.",
      definition: "Describes streams, pans, or wetlands that hold water seasonally or after storms and dry out later."
    },
    {
      word: "Endorheic Basin",
      pronunciation: "en-doh-REE-ik BAY-sun",
      meaning: "A drainage basin with no outlet to the sea.",
      definition: "A closed catchment where water leaves only by evaporation, transpiration, or ground infiltration."
    }
  ]
};