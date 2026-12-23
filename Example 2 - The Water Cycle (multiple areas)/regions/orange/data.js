// Offline-safe Orange-Senqu Basin dataset (aligned to ./images/orange-water-cycle-bg.jpg)
// Includes CAPS Grade 5 learner checkpoints, common misconceptions, and cross-basin links.
window.ORANGE_WATER_CYCLE_DATA = {
  meta: {
    id: "orange",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Orange–Senqu River Basin (Lesotho Highlands to Atlantic Coast)",
    mapPosition: {
      rootLabel: "Orange-Senqu Basin",
      x: 39.0,
      y: 63.5,
      radius: 7.5,
      zoomScale: 2.0,
      origin: "39.0% 63.5%"
    },
    linkedRegionHref: "../kzn/index.html",
    linkedRegionLabel: "KwaZulu-Natal (uMngeni & Indian Ocean)",
    capeRegionHref: "../cape/index.html",
    capeRegionLabel: "Western & Eastern Cape",
    vaalRegionHref: "../vaal/index.html",
    vaalRegionLabel: "Highveld & Vaal Catchment",
    imageSrc: "./images/orange-water-cycle-bg.jpg"
  },
  learnerGoals: [
    "Trace how water moves from high mountain headwaters across dry interior plains to the Atlantic Ocean.",
    "Compare solid (snow/ice), liquid (rivers, dams, estuaries), and gas (water vapour) states in one basin.",
    "Explain why large storage dams and inter-basin transfers matter for towns, farms, and mines in dry regions."
  ],
  theory: [
    {
      id: "evaporation",
      title: "Evaporation & Dry-Air Heat",
      summary: "Solar heat warms open dams, rivers, and estuaries, turning liquid water into invisible water vapour.",
      kznExample: "Linked to KZN & Cape: Hot, dry Karoo and Northern Cape winds pull moisture off rivers quickly, whereas warm Indian Ocean currents off Durban drive heavy coastal evaporation.",
      keyPoints: [
        "Sunlight supplies the energy that changes liquid water into water vapour (gas).",
        "High temperatures, low humidity, and wind speed up evaporation.",
        "Open reservoirs lose water every day—making catchment care essential."
      ],
      misconception: "Water vapour is not visible steam; the white mist you see above waterfalls or cold coasts is already tiny liquid droplets."
    },
    {
      id: "condensation",
      title: "Condensation & Mountain Uplift",
      summary: "Moist air rises over high peaks, cools down, and condenses into clouds and mist.",
      kznExample: "Linked to KZN & Vaal: Just like clouds forming along the uKhahlamba-Drakensberg or Highveld afternoon convection, air rising over the Maloti-Drakensberg cools rapidly.",
      keyPoints: [
        "Air cools as it rises into higher, colder altitudes.",
        "Cooling causes water vapour (gas) to turn back into liquid droplets.",
        "Mountain ranges act as natural barriers that force air upward."
      ],
      misconception: "Clouds do not 'create' new water; they hold tiny suspended droplets recycled from oceans and land."
    },
    {
      id: "precipitation",
      title: "Precipitation: Rain, Snow & Meltwater",
      summary: "Heavy droplets fall back to Earth as rain, sleet, or snow on Southern Africa's highest mountains.",
      kznExample: "Linked to Cape & KZN: Unlike Cape winter fronts or KZN's mainly liquid summer storms, Lesotho Highlands snow stores water in solid form until spring and summer melt.",
      keyPoints: [
        "Precipitation falls when droplets inside clouds grow too heavy for updrafts.",
        "Snowpack acts as a slow-release freshwater store for upper tributaries.",
        "Uneven rainfall across the basin means downstream areas rely on upstream storms."
      ],
      misconception: "Snow is still part of the water cycle—just frozen for a season before melting into runoff."
    },
    {
      id: "collection",
      title: "Collection, Dams & Transfers",
      summary: "Runoff gathers in reservoirs, travels along long river valleys, and enters the sea through coastal estuaries.",
      kznExample: "Linked to Vaal & Cape: Gariep Dam buffers dry spells much like Vaal Dam and Theewaterskloof Dam, while transfer schemes link basins across provinces.",
      keyPoints: [
        "Gravity pulls runoff downhill from ridges into streams and dams.",
        "Dams regulate river flow and store water for dry months.",
        "Estuaries mix fresh river water with ocean water before evaporation continues."
      ],
      misconception: "A dam does not make water disappear; it holds it back so communities can use it steadily."
    }
  ],
  hotspots: [
    {
      id: "hs-orange-peaks",
      stage: "condensation",
      label: "Maloti-Drakensberg Cloud Deck",
      top: 17,
      left: 11,
      zoomScale: 1.7,
      origin: "11% 17%",
      shortNote: "High altitude cools rising air into clouds.",
      explanation: "Moist air pushed up the steep Maloti-Drakensberg escarpment cools and condenses into thick clouds and mist.",
      checkQuestion: "Why do clouds often hug mountain slopes instead of staying flat over lowlands?"
    },
    {
      id: "hs-orange-snow",
      stage: "precipitation",
      label: "Lesotho Highlands Snow & Headwaters",
      top: 24,
      left: 17,
      zoomScale: 1.75,
      origin: "17% 24%",
      shortNote: "Snow and mountain rain feed the Senqu.",
      explanation: "Winter snow and heavy mountain rain supply the upper Senqu (Orange) River, releasing meltwater gradually into lower valleys.",
      checkQuestion: "How does mountain snow help rivers during drier months?"
    },
    {
      id: "hs-orange-gariep",
      stage: "collection",
      label: "Gariep Dam & Storage Basin",
      top: 75,
      left: 21,
      zoomScale: 1.75,
      origin: "21% 75%",
      shortNote: "Stores runoff for farming, towns, and power.",
      explanation: "Gariep Dam captures vast upstream runoff behind its wall, helping supply irrigation schemes, towns, and hydro-power generation.",
      checkQuestion: "What happens to a dam's storage if silt from eroded slopes builds up over time?"
    },
    {
      id: "hs-orange-arid",
      stage: "evaporation",
      label: "Karoo & Richtersveld Evaporation Zone",
      top: 42,
      left: 56,
      zoomScale: 1.65,
      origin: "56% 42%",
      shortNote: "Dry heat speeds up evaporation along the valley.",
      explanation: "As the river crosses sun-baked semi-arid terrain, strong heat and dry breezes return water vapour back to the sky.",
      checkQuestion: "Which two weather conditions here speed up evaporation the most?"
    },
    {
      id: "hs-orange-mouth",
      stage: "collection",
      label: "Alexander Bay Estuary & Atlantic",
      top: 61,
      left: 88,
      zoomScale: 1.75,
      origin: "88% 61%",
      shortNote: "Fresh river flow meets the Atlantic Ocean.",
      explanation: "At the end of its journey across Southern Africa, the river enters the Atlantic through a coastal estuary where fresh and salty water meet.",
      checkQuestion: "How does water reaching the Atlantic stay connected to inland rainfall?"
    }
  ],
  glossaryAddons: [
    {
      word: "Headwaters",
      pronunciation: "HED-waw-terz",
      meaning: "The starting streams of a river high in the mountains.",
      definition: "Upper tributaries where rainfall and snowmelt first gather to form a river."
    },
    {
      word: "Inter-Basin Transfer",
      pronunciation: "IN-ter BAY-sun TRANS-fer",
      meaning: "Moving water between river systems using tunnels or canals.",
      definition: "Infrastructure that shares water from a catchment with surplus flow to another region facing shortages."
    },
    {
      word: "Siltation",
      pronunciation: "sil-TAY-shun",
      meaning: "Soil and sand settling inside dams or riverbeds.",
      definition: "Sediment washed off bare slopes by runoff that gradually reduces how much water a dam can hold."
    }
  ]
};