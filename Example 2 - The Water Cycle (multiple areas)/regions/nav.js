(function () {
  "use strict";

  function normalizePrefix(prefix) {
    if (!prefix) return "./";
    return prefix.endsWith("/") ? prefix : `${prefix}/`;
  }

  function inferRootPrefixFromScript() {
    const script = document.currentScript;
    if (!script) return null;

    const src = script.getAttribute("src") || "";
    if (!src || /^(https?:|mailto:|tel:|\/)/i.test(src)) return null;

    // Examples:
    // "./nav.js"        -> "./"
    // "nav.js"          -> "./"
    // "../nav.js"       -> "../"
    // "../../nav.js"    -> "../../"
    const idx = src.lastIndexOf("/");
    if (idx === -1) return "./";
    return normalizePrefix(src.slice(0, idx + 1));
  }

  function rebaseRelativeHref(href, rootPrefix) {
    if (!href) return "#";
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(href)) {
      return href;
    }

    const prefix = normalizePrefix(rootPrefix);
    let clean = href.replace(/^\.\//, "");

    // Guard against double "regions/" if rootPrefix already resolves to regions/
    if (prefix === "./" && /^regions\//i.test(clean)) {
      clean = clean.replace(/^regions\//i, "");
    }

    return `${prefix}${clean}`;
  }

  function detectCurrentRegionId() {
    const bodyRegion = document.body && document.body.dataset ? document.body.dataset.regionId : "";
    if (bodyRegion) return bodyRegion.toLowerCase();

    const parts = window.location.pathname.split("/").filter(Boolean);
    const regionsIdx = parts.lastIndexOf("regions");
    if (regionsIdx !== -1 && parts[regionsIdx + 1]) {
      const candidate = parts[regionsIdx + 1].toLowerCase();
      if (!candidate.endsWith(".html")) return candidate;
    }
    return "root";
  }

  /**
   * Renders region switcher links into a target container from window.SOUTHERN_AFRICA_MAP_DATA.
   * @param {Object} options
   * @param {string|HTMLElement} [options.target="#regionNavBar"]
   * @param {string} [options.rootPrefix] Explicit override; otherwise uses data-root-prefix or script src
   * @param {string} [options.activeRegionId]
   * @param {boolean} [options.includeMapLink=true]
   * @param {string} [options.mapLabel="Map"]
   */
  function renderRegionNav(options) {
    const opts = options || {};
    const data = window.SOUTHERN_AFRICA_MAP_DATA;
    const container =
      typeof opts.target === "string"
        ? document.querySelector(opts.target)
        : opts.target;

    if (!container || !data || !Array.isArray(data.regions)) {
      return;
    }

    const inferredPrefix = inferRootPrefixFromScript();
    const rawPrefix =
      opts.rootPrefix ||
      (container.dataset && container.dataset.rootPrefix) ||
      inferredPrefix ||
      "./";
    const rootPrefix = normalizePrefix(rawPrefix);

    const activeId = (opts.activeRegionId || detectCurrentRegionId()).toLowerCase();
    const includeMapLink = opts.includeMapLink !== false;

    const fragment = document.createDocumentFragment();

    if (includeMapLink) {
      const mapLink = document.createElement("a");
      mapLink.className = "region-pill";
      mapLink.href = `${rootPrefix}index.html`;
      mapLink.dataset.regionId = "root";
      mapLink.textContent = opts.mapLabel || "Map";
      if (activeId === "root" || activeId === "map") {
        mapLink.setAttribute("aria-current", "true");
      }
      fragment.appendChild(mapLink);
    }

    data.regions.forEach((region) => {
      const pill = document.createElement("a");
      pill.className = "region-pill";
      pill.href = rebaseRelativeHref(region.href, rootPrefix);
      pill.dataset.regionId = region.id;
      pill.textContent = region.shortLabel || region.name;

      if (region.id.toLowerCase() === activeId) {
        pill.setAttribute("aria-current", "true");
      }

      fragment.appendChild(pill);
    });

    container.replaceChildren(fragment);
  }

  function autoInit() {
    const inferredPrefix = inferRootPrefixFromScript();
    const targets = document.querySelectorAll("[data-region-nav], #regionNavBar");
    targets.forEach((el) => {
      renderRegionNav({
        target: el,
        rootPrefix: (el.dataset && el.dataset.rootPrefix) || inferredPrefix || "./",
        activeRegionId: el.dataset ? el.dataset.activeRegion : undefined,
        includeMapLink: el.dataset ? el.dataset.includeMap !== "false" : true,
        mapLabel: (el.dataset && el.dataset.mapLabel) || "Map"
      });
    });
  }

  window.SouthernAfricaNav = {
    renderRegionNav: renderRegionNav,
    rebaseRelativeHref: rebaseRelativeHref,
    detectCurrentRegionId: detectCurrentRegionId
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", autoInit);
  } else {
    autoInit();
  }
})();