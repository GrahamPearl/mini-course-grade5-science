// Offline-safe Okavango Delta dataset (aligned to ./images/okavango-water-cycle-bg.jpg)
// Includes CAPS Grade 5 learner checkpoints, common misconceptions, and cross-basin links.
window.OKAVANGO_WATER_CYCLE_DATA = {
  meta: {
    id: "okavango",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    topic: "The Water Cycle",
    region: "Okavango Delta (Inland Wetland Basin, Botswana)",
    mapPosition: {
      rootLabel: "Okavango Delta",
      x: 46.0,
      y: 24.5,
      radius: 7.5,
      zoomScale: 2.0,
      origin: "46.0% 24.5%"
    },
    linkedRegionHref: "../kzn/index.html",
    linkedRegionLabel: "KwaZulu-Natal (uMngeni & Indian Ocean)",
    capeRegionHref: "../cape/index.html",
    capeRegionLabel: "Western & Eastern Cape",
    vaalRegionHref: "../vaal/index.html",
    vaalRegionLabel: "Highveld & Vaal Catchment",
    orangeRegionHref: "../orange/index.html",
    orangeRegionLabel: "Orange–Senqu Basin",
    imageSrc: "./images/okavango-water-cycle-bg.jpg"
  },
  learnerGoals: [
    "Explain how an inland (endorheic) basin closes the water cycle without flowing into the ocean.",
    "Trace how seasonal rain in Angola creates a flood pulse that spreads across Botswana's dry Kalahari sands.",
    "Compare evaporation from open water with transpiration from reeds, papyrus, and palm islands."
  ],
  theory: [
    {
      id: "evaporation",
      title: "Evaporation & Transpiration",
      summary: "Strong Kalahari sunshine turns shallow lagoon water into invisible water vapour, while wetland plants release moisture through their leaves.",
      kznExample: "Linked to KZN, Cape, Vaal & Orange: Most of the Okavango's water returns directly to the sky through evaporation and plant transpiration rather than flowing to the sea like the uMngeni, Berg, or Orange Rivers.",
      keyPoints: [
        "Sunlight heats shallow floodplains, speeding up liquid-to-gas evaporation.",
        "Wetland plants (reeds, papyrus, palms) release water vapour via transpiration.",
        "Together, evaporation and transpiration recycle almost all of the delta's water."
      ],
      misconception: "A river does not have to reach the ocean to finish the water cycle—evaporation and infiltration can return water straight to the sky and soil."
    },
    {
      id: "condensation",
      title: "Condensation & Cumulus Clouds",
      summary: "Warm, moist air rising above the sunlit wetlands cools higher in the atmosphere, condensing into cumulus clouds.",
      kznExample: "Linked to Vaal & Orange: Like afternoon convection on the Highveld, heat over the Okavango lifts water vapour until it cools into puffy white and grey-bellied clouds.",
      keyPoints: [
        "Rising warm air carries invisible water vapour upward.",
        "As the air cools, vapour condenses into tiny liquid droplets around dust particles.",
        "Those droplets gather to form bright cumulus clouds."
      ],
      misconception: "Clouds are made of tiny liquid droplets or ice crystals, not floating puddles of water vapour."
    },
    {
      id: "precipitation",
      title: "Precipitation & Distant Seasonal Rain",
      summary: "Heavy cloud droplets fall as localized rain showers over the delta and as heavy seasonal rain far upstream in Angola's highlands.",
      kznExample: "Linked to Orange & KZN: Just as Lesotho Highlands rain feeds the Orange River months downstream, Angolan summer rains send floodwaters slowly into the Okavango Delta during Botswana's dry winter.",
      keyPoints: [
        "Rain falls when cloud droplets grow too heavy to stay suspended.",
        "A localized rain shower can soak one part of the delta while nearby sand stays dry.",
        "Seasonal rain hundreds of kilometres upstream drives the delta's annual flood."
      ],
      misconception: "Flooding does not always mean it is raining right where you stand—rivers can carry rain from distant highlands."
    },
    {
      id: "collection",
      title: "Collection, Infiltration & Inland Spread",
      summary: "Water enters through winding channels, fans out across shallow floodplains, and soaks into porous Kalahari sand.",
      kznExample: "Linked to Cape & Vaal: Instead of collecting behind a concrete dam wall like Vaal Dam or Theewaterskloof Dam, the Okavango stores water naturally in wetlands and sandy soil.",
      keyPoints: [
        "Winding main channels carry floodwater into the flat delta plain.",
        "Shallow lagoons and reed beds slow the water down and filter out silt.",
        "Sandy ground allows water to infiltrate and replenish underground water stores."
      ],
      misconception: "Water that soaks into the ground is not 'lost'—it becomes groundwater that keeps trees and wells alive."
    }
  ],
  hotspots: [
    {
      id: "hs-okavango-clouds",
      stage: "condensation",
      label: "Cumulus Clouds & Moisture Uplift",
      top: 22,
      left: 28,
      zoomScale: 1.65,
      origin: "28% 22%",
      shortNote: "Rising moist air cools into cumulus clouds.",
      explanation: "Sunlit wetlands warm the air above them. As this moist air rises and cools, invisible water vapour condenses into bright cumulus clouds across the wide Kalahari sky.",
      checkQuestion: "Why do these clouds look brighter on top and slightly darker near their flat base?"
    },
    {
      id: "hs-okavango-rain",
      stage: "precipitation",
      label: "Distant Rain Curtain",
      top: 40,
      left: 22,
      zoomScale: 1.75,
      origin: "22% 40%",
      shortNote: "Localized rain falls over the upper floodplain.",
      explanation: "A soft rain shaft delivers fresh water back to the surface. Combined with heavy seasonal rains upstream in Angola, this precipitation keeps the delta's annual flood cycle moving.",
      checkQuestion: "How can a river flood in a dry season when no rain is falling overhead?"
    },
    {
      id: "hs-okavango-channel",
      stage: "collection",
      label: "Winding Inflow Channel",
      top: 67,
      left: 19,
      zoomScale: 1.75,
      origin: "19% 67%",
      shortNote: "Carries floodwater into the inland delta.",
      explanation: "This deep, curving channel funnels water from the Okavango River into the flat basin, where it branches out into smaller streams instead of flowing to the sea.",
      checkQuestion: "How is this channel's ending different from the Orange River mouth at Alexander Bay?"
    },
    {
      id: "hs-okavango-wetland",
      stage: "collection",
      label: "Floodplains & Reed Beds",
      top: 48,
      left: 48,
      zoomScale: 1.7,
      origin: "48% 48%",
      shortNote: "Slows water, filters silt, and feeds plants.",
      explanation: "As water fans out into shallow lagoons and grassy reed islands, the flow slows down. Reeds absorb water and release vapour through transpiration, while sunlight drives evaporation.",
      checkQuestion: "How do reeds and papyrus help keep the delta water clean?"
    },
    {
      id: "hs-okavango-sands",
      stage: "evaporation",
      label: "Kalahari Sands & Drying Pools",
      top: 72,
      left: 79,
      zoomScale: 1.75,
      origin: "79% 72%",
      shortNote: "Evaporation and infiltration at the dry edge.",
      explanation: "Along the sunny, dry edges of the delta, shallow pools shrink rapidly as water evaporates into the warm air and soaks (infiltrates) into the sandy Kalahari soil.",
      checkQuestion: "Where does the water go when one of these shallow pools dries up?"
    }
  ],
  glossaryAddons: [
    {
      word: "Inland Delta",
      pronunciation: "IN-land DEL-tah",
      meaning: "A fan of wet channels that ends on land instead of the ocean.",
      definition: "A triangular wetland formed where a river slows down and spreads across flat inland terrain rather than emptying into a sea."
    },
    {
      word: "Evapotranspiration",
      pronunciation: "ee-vap-oh-tran-spih-RAY-shun",
      meaning: "Water leaving land through both evaporation and plants.",
      definition: "The combined loss of water vapour to the atmosphere from open water, soil evaporation, and transpiration through plant leaves."
    },
    {
      word: "Infiltration",
      pronunciation: "in-fil-TRAY-shun",
      meaning: "Water soaking downwards into soil and sand.",
      definition: "The process by which surface water enters porous soil or sand to recharge underground moisture and groundwater."
    }
  ]
};