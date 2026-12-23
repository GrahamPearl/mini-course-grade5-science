// Offline-safe data store (no ES modules or fetch for file:// compatibility)
window.WATER_CYCLE_DATA = {
  meta: {
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "KwaZulu-Natal, South Africa",
    imageSrc: "./assets/images/bg.jpg"
  },
  theory: [
    {
      id: "evaporation",
      title: "Evaporation",
      summary: "Heat from the Sun warms surface water so it changes into invisible water vapour.",
      kznExample: "Sunlight warming the Indian Ocean off Durban, Inanda Dam, and the uMngeni River.",
      keyPoints: [
        "Requires heat energy from the Sun.",
        "Changes liquid water into a gas (water vapour).",
        "Happens faster on warm, windy, or sunny days."
      ]
    },
    {
      id: "condensation",
      title: "Condensation",
      summary: "Rising water vapour cools and turns back into tiny liquid droplets that form clouds.",
      kznExample: "Moist air rising over the Valley of a Thousand Hills and cooling near the Drakensberg.",
      keyPoints: [
        "Caused by cooling in the upper atmosphere.",
        "Changes gas (water vapour) back into liquid droplets.",
        "Creates clouds and mist."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation",
      summary: "Water falls from clouds back to Earth as rain, hail, or snow.",
      kznExample: "Summer rainstorms over KZN valleys and winter snow on high uKhahlamba-Drakensberg peaks.",
      keyPoints: [
        "Occurs when cloud droplets become too heavy to stay aloft.",
        "Forms include rain (liquid), hail (ice pellets), and snow (ice crystals).",
        "Replenishes rivers, dams, and soil moisture."
      ]
    },
    {
      id: "collection",
      title: "Collection & Runoff",
      summary: "Water gathers in dams, wetlands, rivers, and oceans, or soaks underground.",
      kznExample: "Surface runoff feeding the uMngeni and Tugela rivers, wetlands, and the Indian Ocean.",
      keyPoints: [
        "Runoff flows downhill over land into lower basins.",
        "Infiltration lets water soak into soil as groundwater.",
        "Returns water to oceans and dams to restart the cycle."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-ocean",
      stage: "evaporation",
      label: "Indian Ocean Evaporation",
      top: 24,
      left: 83,
      zoomScale: 1.65,
      origin: "83% 24%",
      shortNote: "Sun heats ocean water into vapour.",
      explanation: "Solar radiation warms the surface of the Indian Ocean along the KZN coast, turning liquid water into invisible water vapour that rises into the sky."
    },
    {
      id: "hs-clouds",
      stage: "condensation",
      label: "Cloud Condensation",
      top: 22,
      left: 44,
      zoomScale: 1.6,
      origin: "44% 22%",
      shortNote: "Cooling vapour forms clouds.",
      explanation: "As warm air rises inland, it cools and condenses into dense cloud formations above the hills and escarpment."
    },
    {
      id: "hs-rain",
      stage: "precipitation",
      label: "Valley Rain Shower",
      top: 41,
      left: 51,
      zoomScale: 1.75,
      origin: "51% 41%",
      shortNote: "Rain falls over KZN hills.",
      explanation: "Heavy droplets fall as rain curtains across the inland valleys, delivering fresh water to plants, soil, and streams."
    },
    {
      id: "hs-snow",
      stage: "precipitation",
      label: "Drakensberg Snow & Mist",
      top: 26,
      left: 14,
      zoomScale: 1.8,
      origin: "14% 26%",
      shortNote: "Cold peaks hold snow and mist.",
      explanation: "High altitudes on the uKhahlamba-Drakensberg can get cold enough for snow and low mist, storing water before spring melt."
    },
    {
      id: "hs-river",
      stage: "collection",
      label: "Dam, River & Estuary",
      top: 56,
      left: 56,
      zoomScale: 1.7,
      origin: "56% 56%",
      shortNote: "Runoff collects and returns to sea.",
      explanation: "Water gathers in the inland dam and winds along the river valley and estuary back toward the Indian Ocean."
    }
  ],
  glossary: [
    {
      word: "Atmosphere",
      pronunciation: "AT-muh-sfeer",
      meaning: "The blanket of air around Earth.",
      definition: "The layer of gases surrounding Earth where weather, clouds, and water vapour movement take place."
    },
    {
      word: "Collection",
      pronunciation: "kuh-LEK-shun",
      meaning: "Water gathering in dams, rivers, oceans, or underground.",
      definition: "The stage of the water cycle in which precipitation gathers in surface reservoirs or infiltrates into groundwater."
    },
    {
      word: "Condensation",
      pronunciation: "kon-den-SAY-shun",
      meaning: "Cooling gas turning back into tiny liquid drops.",
      definition: "The change of state from water vapour (gas) to liquid water droplets as air cools, forming clouds."
    },
    {
      word: "Dam",
      pronunciation: "DAM",
      meaning: "A wall built across a river to hold back water.",
      definition: "A human-made structure that stores river water for municipal supply, irrigation, and flood control."
    },
    {
      word: "Evaporation",
      pronunciation: "ee-vap-uh-RAY-shun",
      meaning: "Liquid water warming up and turning into gas.",
      definition: "The process by which heat energy changes liquid water at a surface into water vapour."
    },
    {
      word: "Gas",
      pronunciation: "GAS",
      meaning: "Matter that spreads out to fill its space.",
      definition: "A state of matter without a fixed shape or fixed volume, such as water vapour."
    },
    {
      word: "Groundwater",
      pronunciation: "GROWND-waw-ter",
      meaning: "Water hidden under the soil and rocks.",
      definition: "Water stored beneath Earth's surface within soil pores, sand, and fractures in rock."
    },
    {
      word: "Hail",
      pronunciation: "HAYL",
      meaning: "Hard balls of ice falling from storm clouds.",
      definition: "Solid precipitation made of layered ice pellets formed in strong convective updrafts."
    },
    {
      word: "Heat Energy",
      pronunciation: "HEET EN-er-jee",
      meaning: "Warmth that can change temperature or state.",
      definition: "Thermal energy transferred from warmer objects (like the Sun) to cooler ones, driving evaporation."
    },
    {
      word: "Infiltration",
      pronunciation: "in-fil-TRAY-shun",
      meaning: "Rainwater soaking down into the ground.",
      definition: "The downward movement of surface water through soil layers into the subsurface."
    },
    {
      word: "Liquid",
      pronunciation: "LIK-wid",
      meaning: "Matter that flows and takes a container's shape.",
      definition: "A state of matter with a fixed volume but no fixed shape, such as river water or rain."
    },
    {
      word: "Precipitation",
      pronunciation: "pri-sip-i-TAY-shun",
      meaning: "Rain, hail, or snow falling from clouds.",
      definition: "Any liquid or solid water product that condenses in the atmosphere and falls to Earth's surface."
    },
    {
      word: "Rain",
      pronunciation: "RAYN",
      meaning: "Drops of liquid water falling from the sky.",
      definition: "Liquid precipitation formed when cloud droplets coalesce and become too heavy for updrafts."
    },
    {
      word: "Runoff",
      pronunciation: "RUN-of",
      meaning: "Water flowing over the ground into streams and rivers.",
      definition: "The portion of precipitation or meltwater that flows across land surfaces toward lower elevations."
    },
    {
      word: "Snow",
      pronunciation: "SNOH",
      meaning: "Soft white ice crystals falling in freezing air.",
      definition: "Frozen precipitation composed of branched ice crystals formed at sub-freezing temperatures."
    },
    {
      word: "Solid",
      pronunciation: "SOL-id",
      meaning: "Matter that keeps its own shape.",
      definition: "A state of matter with a fixed shape and volume, such as ice, hail, or snow."
    },
    {
      word: "State of Matter",
      pronunciation: "STAYT uv MAT-er",
      meaning: "The physical form something is in: solid, liquid, or gas.",
      definition: "A distinct physical form of matter—solid, liquid, or gas—determined by temperature and pressure."
    },
    {
      word: "Surface Water",
      pronunciation: "SER-fis WAW-ter",
      meaning: "Water sitting on top of the land.",
      definition: "Water found above ground in oceans, rivers, dams, lakes, and wetlands."
    },
    {
      word: "Water Cycle",
      pronunciation: "WAW-ter SY-kul",
      meaning: "The endless journey of water around Earth.",
      definition: "The continuous biogeochemical circulation of water between Earth's surface, subsurface, and atmosphere."
    },
    {
      word: "Water Vapour",
      pronunciation: "WAW-ter VAY-per",
      meaning: "Invisible water gas in the air.",
      definition: "Water in its gaseous phase, produced by evaporation or sublimation."
    }
  ]
};