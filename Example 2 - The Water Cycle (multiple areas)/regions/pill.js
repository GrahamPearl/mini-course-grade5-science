(function () {
  "use strict";

  function normalizePrefix(prefix) {
    if (!prefix) return "./";
    return prefix.endsWith("/") ? prefix : `${prefix}/`;
  }

  function rebaseRelativeHref(href, rootPrefix) {
    if (!href) return "#";
    if (/^(https?:|mailto:|tel:|#|\/)/i.test(href)) {
      return href;
    }
    const clean = href.replace(/^\.\//, "");
    return `${normalizePrefix(rootPrefix)}${clean}`;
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
   * @param {string} [options.rootPrefix="./"] Use "../" from regions/<name>/index.html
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

    const rootPrefix = normalizePrefix(
      opts.rootPrefix || (container.dataset ? container.dataset.rootPrefix : "./")
    );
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
    const targets = document.querySelectorAll("[data-region-nav], #regionNavBar");
    targets.forEach((el) => {
      renderRegionNav({
        target: el,
        rootPrefix: el.dataset.rootPrefix || "./",
        activeRegionId: el.dataset.activeRegion || undefined,
        includeMapLink: el.dataset.includeMap !== "false",
        mapLabel: el.dataset.mapLabel || "Map"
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