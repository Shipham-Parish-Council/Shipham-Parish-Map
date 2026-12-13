const map = L.map("map", {
  center: [51.3135, -2.8005],
  zoom: 14,
  minZoom: 10,
  maxZoom: 19
});

const baseMaps = {
  "OpenStreetMap": L.tileLayer(
    "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    {
      maxZoom: 19,
      attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\">OpenStreetMap contributors</a>"
    }
  ).addTo(map)
};

L.control.scale({ imperial: false }).addTo(map);

const layerDefinitions = [
  {
    name: "Parish Council assets",
    file: "layers/parish-assets.geojson",
    visible: true,
    style: {
      color: "#145da0",
      weight: 3,
      opacity: 0.9,
      fillColor: "#4fa3e3",
      fillOpacity: 0.28
    }
  }
];

const overlays = {};
const statusElement = document.getElementById("data-status");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function popupContent(properties = {}) {
  const excluded = new Set(["id", "fid", "geometry"]);
  const rows = Object.entries(properties)
    .filter(([key, value]) => !excluded.has(key.toLowerCase()) && value !== null && value !== "")
    .map(([key, value]) =>
      `<tr><th scope="row">${escapeHtml(key.replaceAll("_", " "))}</th><td>${escapeHtml(value)}</td></tr>`
    );

  return rows.length
    ? `<table class="popup-table">${rows.join("")}</table>`
    : "<p>No further information is available.</p>";
}

function pointToLayer(feature, latlng) {
  return L.circleMarker(latlng, {
    radius: 7,
    color: "#0b416a",
    weight: 2,
    fillColor: "#4fa3e3",
    fillOpacity: 0.85
  });
}

async function loadLayers() {
  let loaded = 0;

  for (const definition of layerDefinitions) {
    const group = L.geoJSON(null, {
      style: definition.style,
      pointToLayer,
      onEachFeature(feature, layer) {
        layer.bindPopup(popupContent(feature.properties));
      }
    });

    overlays[definition.name] = group;
    if (definition.visible) group.addTo(map);

    try {
      const response = await fetch(definition.file, { cache: "no-cache" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      group.addData(data);
      loaded += 1;
    } catch (error) {
      console.error(`Unable to load ${definition.name}:`, error);
    }
  }

  L.control.layers(baseMaps, overlays, {
    collapsed: false,
    position: "topright"
  }).addTo(map);

  statusElement.textContent =
    loaded === layerDefinitions.length
      ? "Map data loaded"
      : "Some map layers could not be loaded";
}

const aboutButton = document.getElementById("about-button");
const aboutPanel = document.getElementById("about-panel");

aboutButton.addEventListener("click", () => {
  const opening = aboutPanel.hidden;
  aboutPanel.hidden = !opening;
  aboutButton.setAttribute("aria-expanded", String(opening));
});

loadLayers();
