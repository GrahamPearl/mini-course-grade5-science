// Root index dataset for "Water Cycles in Southern Africa"
// Coordinates align with the circular study rings on ./images/southern-africa-water-cycles.jpg
const circleFixes = {
  okavango: { x: 46.0, y: 23.0, radius: 4.9 },
  vaal:     { x: 60.0, y: 50.0, radius: 4.9 },
  orange:   { x: 39.0, y: 63.2, radius: 4.9 },
  kzn:      { x: 71.8, y: 63.15, radius: 4.9 },
  cape:     { x: 33.2, y: 85.8, radius: 5.9 },
  cuvelai:  { x: 26.5, y: 20.5, radius: 4.9 },
  zambezi:  { x: 63.5, y: 18.5, radius: 4.9 },
  limpopo:  { x: 72.5, y: 38.0, radius: 4.9 }
};

window.SOUTHERN_AFRICA_MAP_DATA = {
  meta: {
    siteTitle: "Water Cycles in Southern Africa",
    grade: "Grade 5",
    subject: "Natural Sciences & Technology (CAPS)",
    mapImageSrc: "./images/southern-africa-water-cycles.jpg",
    defaultZoom: 1,
    defaultOrigin: "50% 50%"
  },
  regions: [
    {
      id: "kzn",
      name: "KwaZulu-Natal",
      shortLabel: "KZN",
      href: "./kzn/index.html",
      theoryHref: "./kzn/theory.html",
      glossaryHref: "./kzn/glossary.html",
      circle: { x: 71.8, y: 63.15, radius: 4.9 },
      zoomScale: 2.1,
      origin: "74% 63%",
      summary: "Warm Indian Ocean evaporation, Drakensberg cloud uplift, summer storms, and the uMngeni catchment.",
      keyFeatures: ["Inanda Dam", "uMngeni River", "Durban coast"]
    },
    {
      id: "cape",
      name: "Western & Eastern Cape",
      shortLabel: "Cape",
      href: "./cape/index.html",
      theoryHref: "./cape/theory.html",
      glossaryHref: "./cape/glossary.html",
      circle: { x: 33.2, y: 85.8, radius: 5.9 },
      zoomScale: 2.1,
      origin: "33% 86%",
      summary: "Winter frontal rainfall, Cape Fold mountain catchments, coastal contrast, and estuaries.",
      keyFeatures: ["Theewaterskloof Dam", "Berg River", "Tsitsikamma coast"]
    },
    {
      id: "vaal",
      name: "Highveld & Vaal",
      shortLabel: "Vaal",
      href: "./vaal/index.html",
      theoryHref: "./vaal/theory.html",
      glossaryHref: "./vaal/glossary.html",
      circle: { x: 60.0, y: 50.0, radius: 4.9 },
      zoomScale: 2.0,
      origin: "63% 49%",
      summary: "Convective afternoon storms, localized rain curtains, and inland reservoir storage.",
      keyFeatures: ["Vaal Dam", "Vaal River", "Highveld grasslands"]
    },
    {
      id: "orange",
      name: "Orange-Senqu Basin",
      shortLabel: "Orange",
      href: "./orange/index.html",
      theoryHref: "./orange/theory.html",
      glossaryHref: "./orange/glossary.html",
      circle: { x: 39, y: 63.2, radius: 4.9 },
      zoomScale: 2.0,
      origin: "39% 63%",
      summary: "Highland snowmelt and headwaters flowing across arid plains and large dams to the Atlantic.",
      keyFeatures: ["Maloti-Drakensberg", "Gariep Dam", "Alexander Bay"]
    },
    {
      id: "okavango",
      name: "Okavango Delta",
      shortLabel: "Okavango",
      href: "./okavango/index.html",
      theoryHref: "./okavango/theory.html",
      glossaryHref: "./okavango/glossary.html",
      circle: { x: 46, y: 23, radius: 4.9 },
      zoomScale: 2.0,
      origin: "46% 26%",
      summary: "Seasonal inland floodwaters that spread, infiltrate, and evaporate rather than reaching the sea.",
      keyFeatures: ["Panhandle inflow", "Seasonal floodplains", "Evapotranspiration"]
    },
    {
      id: "cuvelai",
      name: "Cuvelai–Etosha Basin",
      shortLabel: "Cuvelai",
      href: "./cuvelai/index.html",
      theoryHref: "./cuvelai/theory.html",
      glossaryHref: "./cuvelai/glossary.html",
      circle: { x: 27.45, y: 19.4, radius: 4.9 },
      zoomScale: 2.0,
      origin: "26.5% 20.5%",
      summary: "Seasonal oshana flood channels, pan evaporation, and salt-crust formation across northern Namibia.",
      keyFeatures: ["Oshana channels", "Etosha pan edge", "Ephemeral runoff"]
    },
    {
      id: "zambezi",
      name: "Zambezi Basin",
      shortLabel: "Zambezi",
      href: "./zambezi/index.html",
      theoryHref: "./zambezi/theory.html",
      glossaryHref: "./zambezi/glossary.html",
      circle: { x: 59.25, y: 17.5, radius: 4.9 },
      zoomScale: 2.0,
      origin: "63.5% 18.5%",
      summary: "Large transboundary river system, waterfall spray plumes, gorge flow, and reservoir regulation.",
      keyFeatures: ["Upper channels", "Waterfall gorge", "Reservoir storage"]
    },
    {
      id: "limpopo",
      name: "Limpopo Basin",
      shortLabel: "Limpopo",
      href: "./limpopo/index.html",
      theoryHref: "./limpopo/theory.html",
      glossaryHref: "./limpopo/glossary.html",
      circle: { x: 67.5, y: 36.55, radius: 4.9 },
      zoomScale: 2.0,
      origin: "72.5% 38.0%",
      summary: "Semi-arid bushveld catchment with sandbars, weirs, and shared cross-border runoff.",
      keyFeatures: ["Rocky kopjes", "River weirs", "Sandy bends"]
    }
  ]
};