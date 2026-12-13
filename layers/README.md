# Map layers

Place public GeoJSON files in this folder.

The starter map currently loads `parish-assets.geojson`. Replace that file with
an export from QGIS using the same filename to update the layer without changing
the website code.

Requirements:

- Coordinate reference system: WGS 84 / EPSG:4326
- Encoding: UTF-8
- Geometry: points, lines or polygons
- Include only attributes suitable for public release
- Use short, descriptive field aliases because these appear in pop-ups
- Confirm licensing and attribution before publication

To add another layer rather than replace the starter layer, add the GeoJSON file
here and add another object to `layerDefinitions` in `app.js`.
