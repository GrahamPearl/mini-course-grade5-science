// Offline-safe Highveld / Vaal Catchment dataset (aligned to @highveld_vaal_catchment)
window.VAAL_WATER_CYCLE_DATA = {
  meta: {
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Highveld & Vaal Catchment (Gauteng / Transvaal)",
    linkedRegionHref: "../kzn/index.html",
    linkedRegionLabel: "KwaZulu-Natal (uMngeni & Indian Ocean)",
    capeRegionHref: "../cape/index.html",
    capeRegionLabel: "Western & Eastern Cape",
    imageSrc: "./images/vaal-water-cycle-bg.jpg"
  },
  theory: [
    {
      id: "evaporation",
      title: "Evaporation on the Highveld",
      summary: "Solar heat warms open reservoirs and river stretches across the Highveld, turning liquid water into invisible water vapour.",
      kznExample: "Linked to KZN & Cape: Inland storage basins like Vaal Dam experience steady evaporation under warm, breezy Highveld skies, complementing coastal evaporation in Durban and the Cape.",
      keyPoints: [
        "Heat energy from the Sun drives evaporation from dams and rivers.",
        "Wide, shallow reservoirs lose more water to evaporation during dry spells.",
        "Rising warm air carries water vapour into the upper atmosphere."
      ]
    },
    {
      id: "condensation",
      title: "Condensation & Convective Clouds",
      summary: "Warm, moist Highveld air rises and cools, condensing into towering cumulus clouds.",
      kznExample: "Linked to KZN & Cape: Similar to moisture rising over the Drakensberg or Cape Fold ranges, Highveld convection builds dramatic afternoon cloud banks.",
      keyPoints: [
        "Cooling air causes water vapour (gas) to change into tiny liquid droplets.",
        "Sunlit cloud tops contrast with darker, moisture-heavy cloud bases.",
        "Convective uplift is a hallmark of inland summer weather."
      ]
    },
    {
      id: "precipitation",
      title: "Precipitation & Summer Downpours",
      summary: "Heavy cloud droplets fall as localized rain curtains, thundershowers, or hail across the Gauteng and Vaal basin.",
      kznExample: "Linked to KZN & Cape: Like KZN's summer storms, the Vaal basin relies heavily on warm-season rain rather than Western Cape winter fronts.",
      keyPoints: [
        "Rain falls when droplets grow too heavy for updrafts to support.",
        "Localized rain curtains can water one valley while nearby ridges stay dry.",
        "Summer storms recharge rivers, wetlands, and soil moisture."
      ]
    },
    {
      id: "collection",
      title: "Collection, Dams & River Flow",
      summary: "Runoff gathers in the Vaal Dam, tributaries, and river channels to supply Gauteng towns, industry, and agriculture.",
      kznExample: "Linked to KZN & Cape: Compare Vaal Dam and Vaal River transfer systems with KZN's Inanda Dam and the Cape's Theewaterskloof Dam.",
      keyPoints: [
        "Surface runoff moves from rocky ridges and grasslands into storage dams.",
        "Controlled dam walls regulate water release along the Vaal River.",
        "Catchment protection keeps downstream water clean and reliable."
      ]
    }
  ],
  hotspots: [
    {
      id: "hs-vaal-clouds",
      stage: "condensation",
      label: "Highveld Cumulus Clouds",
      top: 20,
      left: 52,
      zoomScale: 1.65,
      origin: "52% 20%",
      shortNote: "Warm rising air condenses into clouds.",
      explanation: "Moist air rises across the Highveld and cools into broad cumulus formations with bright sunlit tops and darker bases."
    },
    {
      id: "hs-vaal-rain",
      stage: "precipitation",
      label: "Localized Rain Curtain",
      top: 39,
      left: 36,
      zoomScale: 1.75,
      origin: "36% 39%",
      shortNote: "Summer rain falls over the basin.",
      explanation: "A focused rain shaft delivers fresh water to the grassland slopes and feeds upper catchment streams."
    },
    {
      id: "hs-vaal-escarpment",
      stage: "collection",
      label: "Rocky Escarpment Ridge",
      top: 46,
      left: 14,
      zoomScale: 1.75,
      origin: "14% 46%",
      shortNote: "Steep strata shed runoff downhill.",
      explanation: "Exposed rock ledges and grass slopes guide rainwater downward toward lower valleys and drainage lines."
    },
    {
      id: "hs-vaal-dam",
      stage: "collection",
      label: "Vaal Dam & Spillway Wall",
      top: 59,
      left: 62,
      zoomScale: 1.75,
      origin: "62% 59%",
      shortNote: "Stores water for Gauteng & beyond.",
      explanation: "The dam wall holds back catchment runoff in a large reservoir, supporting municipal supply, irrigation, and river flow."
    },
    {
      id: "hs-vaal-river",
      stage: "evaporation",
      label: "Vaal River Basin & Evaporation",
      top: 68,
      left: 82,
      zoomScale: 1.65,
      origin: "82% 68%",
      shortNote: "Open water exchanges heat & vapour.",
      explanation: "Sunlit river bends and savanna margins exchange heat and moisture with the air, continuing the inland water cycle."
    }
  ],
  glossaryAddons: [
    {
      word: "Convection",
      pronunciation: "kuhn-VEK-shun",
      meaning: "Warm air rising and cool air sinking in a loop.",
      definition: "Heat transfer through the movement of fluids or gases, driving cloud formation and Highveld thunderstorms."
    },
    {
      word: "Reservoir",
      pronunciation: "REZ-er-vwahr",
      meaning: "A large store of water, often behind a dam.",
      definition: "A natural or artificial basin used to collect and regulate water supplies for communities and agriculture."
    },
    {
      word: "Spillway",
      pronunciation: "SPIL-way",
      meaning: "A channel that lets extra dam water pass safely.",
      definition: "A structure on or beside a dam designed to release excess water downstream without damaging the wall."
    }
  ]
};