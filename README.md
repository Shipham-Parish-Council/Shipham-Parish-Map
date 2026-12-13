# Shipham Parish Council Interactive Map

Public interactive mapping platform for Shipham, Rowberrow and Star.

**Live map:** https://shipham-parish-council.github.io/Shipham-Parish-Map/

## Repository structure

- `index.html` — accessible page structure and map container
- `styles.css` — page and map presentation
- `app.js` — Leaflet map settings and layer configuration
- `layers/` — public GeoJSON map layers
- `layers/parish-assets.geojson` — empty starter layer ready to replace

## First QGIS upload

1. In QGIS, right-click the completed layer and choose **Export > Save Features As**.
2. Choose **GeoJSON**.
3. Set the CRS to **WGS 84 / EPSG:4326**.
4. Name the file `parish-assets.geojson`.
5. Check that the exported attributes contain no personal, confidential or
   sensitive information.
6. In GitHub, open the `layers` folder and then open
   `parish-assets.geojson`.
7. Choose the edit or upload/replace option, insert the new file content and
   commit the change to `main`.
8. Allow a few minutes for GitHub Pages to republish, then refresh the live map.

Keeping the same filename means no code change is required.

## Adding more layers

Upload the additional GeoJSON file to `layers/`, then add an object to the
`layerDefinitions` list near the top of `app.js`:

```javascript
{
  name: "Public name shown in the key",
  file: "layers/example.geojson",
  visible: false,
  style: {
    color: "#8b2f2f",
    weight: 2,
    fillColor: "#d98282",
    fillOpacity: 0.25
  }
}
```

Commit both changes to `main`. The new layer will then appear in the map key.

## Publication checks

Before each upload:

- confirm the layer is intended for public access;
- confirm data-source licence and attribution requirements;
- remove unnecessary internal fields;
- check pop-ups, labels and mobile presentation;
- record the source date or last-updated date where appropriate;
- remember that Land Registry polygons show indicative general boundaries only.

The site is published automatically through GitHub Pages.
