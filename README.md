# NHC Innovation map brand: integration guide

The bottom of every map in our apps should show the same brand as the map viewer
(gis.nhci.sa): «مدعوم من» / "Powered by", the NHC Innovation logo and the year in one
corner, and Esri's attribution in the other corner when the app uses Esri.

It works the same in Angular, React, Vue and plain JavaScript, and over ArcGIS, MapLibre,
Leaflet and OpenLayers maps. Pick one of two forms. Both look and behave the same.

| Form | Files | Use it when |
|---|---|---|
| **The component** | `nhci-map-brand.js`, or `nhci-map-brand.ts` for a TypeScript project (28 KB each, 18 KB gzipped; the logo and font are inside) | You want one file and one tag. Recommended. |
| **The HTML snippet** | `nhci-map-brand-html.zip`: `nhci-map-brand.html` plus two font files (13 KB) | You prefer plain markup and CSS that you paste and own. |

![The brand over imagery, in Arabic](screenshots/arcgis-ar-imagery-full.png)

## 1. Add it

**The component.** Copy `nhci-map-brand.js` into your app's static files, load it once,
and put the tag in the element that holds your map. In a TypeScript project you can instead
add `nhci-map-brand.ts` to your sources and `import "./nhci-map-brand";` once; the tag is
then typed (`document.querySelector("nhci-map-brand")` returns `NhciMapBrand`).

```html
<script src="nhci-map-brand.js"></script>

<div class="map-box">
  <div id="map"></div>
  <nhci-map-brand esri></nhci-map-brand>
</div>
```

```css
.map-box { position: relative; }
#map { position: absolute; inset: 0; }
```

The brand fills the bottom edge of `.map-box`: the logo at the start corner (right in
Arabic, left in English), Esri's attribution at the end corner. Presses go through to the
map everywhere except the info button.

**The HTML snippet.** Unzip `nhci-map-brand-html.zip` and put `nhci-map-brand.html` where
the tag goes above: its `<div class="nhci-brand">` inside `.map-box`, its `<style>` in your
page or stylesheet, its `<script>` once in your page. Keep the `fonts` folder next to the
page, or change the two `url("fonts/…")` lines to where you put it. In a framework, put the
CSS in your stylesheet, the `<div>` in your map component's template, and the three script
lines in your app's start-up code. The snippet uses the same switches as the component:

| Component | HTML snippet |
|---|---|
| `esri` | `data-esri` on `.nhci-brand` (present in the file; remove it if your app does not use Esri) |
| `theme="dark"` | `data-theme="dark"` on `.nhci-brand` |
| `sources="…"` | the text of `.nhci-brand-sources`: `document.querySelector(".nhci-brand-sources").textContent = text` |

The rest of this guide shows the component; each line has its snippet equivalent in this table.

## 2. The three attributes

| Attribute | Value | What it does |
|---|---|---|
| `esri` | present or absent | Shows the ⓘ button. It opens "Powered by Esri". Add it if your app uses any Esri product: ArcGIS Maps SDK, ArcGIS services or Esri data. |
| `sources` | text | The data sources line beside the ⓘ button. It shows while the text is non-empty. Set it while Esri content is on screen (see section 4). |
| `theme` | `light` (default) or `dark` | Both read on any background. `dark` looks best over a dark basemap; over satellite imagery keep `light`, even in a dark app. |

Language and direction come from the page: `<html lang="ar" dir="rtl">` shows Arabic,
any other `lang` shows English. When your app changes `lang`, the brand changes with it.
You can also set `lang` and `dir` on the tag itself.

```js
const brand = document.querySelector("nhci-map-brand");
brand.setAttribute("theme", "dark");
brand.setAttribute("sources", "Source: Esri, Vantor, Earthstar Geographics");
brand.setAttribute("sources", "");
```

## 3. Your framework

**Plain JavaScript.** As in section 1.

**Angular.** Add the file to the `scripts` array in `angular.json`, or load it with a
`<script>` tag in `index.html`. Then add `schemas: [CUSTOM_ELEMENTS_SCHEMA]` to the
component that uses the tag:

```html
<nhci-map-brand esri [attr.theme]="theme()" [attr.sources]="sources()" />
```

**React.** Load the script in `index.html`. Then:

```jsx
<nhci-map-brand esri="" theme={theme} sources={sources} />
```

**Vue.** Load the script in `index.html`, and tell Vue the tag is not a component:
`compilerOptions: { isCustomElement: (tag) => tag === "nhci-map-brand" }`. Then:

```html
<nhci-map-brand esri :theme="theme" :sources="sources" />
```

## 4. Your map library

First turn off the library's own attribution, so it does not repeat what the brand shows.
Then, while Esri content is on screen, put its sources text in `sources`.

**ArcGIS Maps SDK for JavaScript 5** ([example](examples/arcgis.html)). Create the view
with `attributionVisible: false`. This keeps the line in step with the SDK's own credits,
and shows it only while content served by Esri is drawn:

```js
const esriHost = /(^|\.)arcgis(online)?\.com$/i;
const isEsri = (layer) => {
  try {
    return esriHost.test(new URL(layer.url ?? layer.urlTemplate).hostname);
  } catch {
    return false;
  }
};
reactiveUtils.watch(
  () => (view.allLayerViews.some((v) => !v.suspended && isEsri(v.layer)) ? view.attributionItems.map((i) => i.text).join(" | ") || "Esri" : ""),
  (text) => brand.setAttribute("sources", text),
  { initial: true },
);
```

On SDK 4.x, use `view.ui.remove("attribution")` in place of `attributionVisible`, and read the
text from `AttributionViewModel` in place of `view.attributionItems`.

For MapLibre, Leaflet and OpenLayers, each Esri service gives its own sources text:

```js
const credit = (url) => fetch(url + "?f=json").then((r) => r.json()).then((j) => j.copyrightText || "Esri");
```

**MapLibre GL JS** ([example](examples/maplibre.html)). Use `new maplibregl.Map({ …, attributionControl: false })`.
Where your code shows or hides an Esri layer, set or clear `sources`:

```js
credit(url).then((text) => brand.setAttribute("sources", text));
brand.setAttribute("sources", "");
```

**Leaflet** ([example](examples/leaflet.html)). Use `L.map("map", { attributionControl: false })`. Then tie
the line to the Esri layer:

```js
esriLayer
  .on("add", () => credit(url).then((text) => brand.setAttribute("sources", text)))
  .on("remove", () => brand.setAttribute("sources", ""));
```

**OpenLayers** ([example](examples/openlayers.html)). Create the map with
`controls: ol.control.defaults.defaults({ attribution: false })`. Then:

```js
esriLayer.on("change:visible", () =>
  esriLayer.getVisible() ? credit(url).then((text) => brand.setAttribute("sources", text)) : brand.setAttribute("sources", ""),
);
```

## 5. Esri's terms: keep them or leave them out

Esri's terms (developers.arcgis.com/documentation/esri-and-data-attribution) ask for two
things when an app uses Esri. The brand meets the minimum the viewer meets:

- **"Powered by Esri"** whenever the app uses an Esri SDK, service or data. It may sit
  "in a window that is accessible from a menu or button": that is the ⓘ button, which the
  `esri` attribute turns on. Never cover the button.
- **The data sources line** while Esri's content (satellite imagery, Wayback, Esri basemaps)
  is on the map, always visible and never covered. That is `sources`, with the full text
  shown when the line is pressed.

**Your app uses Esri:** keep `esri` and drive `sources` as in section 4. Do not place
your own buttons or panels over the bottom corners.

**Your app does not use Esri at all** (for example MapLibre with your own tiles): leave
`esri` out and never set `sources`. Only the logo shows. If your map shows other data whose
licence asks for a visible credit (OpenStreetMap, for example), keep your library's own
attribution control for that. It sits in the other corner and does not collide with the brand.

## 6. Placement and size

- Panels over the map: if a panel covers the map's bottom or a side, move the brand clear
  of it with plain CSS on the tag, for example
  `nhci-map-brand { inset-block-end: 72px; inset-inline-end: 360px; }`.
- Stacking: the tag has `z-index: 1000` so it stays above Leaflet's and OpenLayers' layers.
  Change it in your CSS if a dialog of yours must sit above it.
- Size: when the map is narrower than 480 px (a phone, or a small map card on a large
  screen), the brand draws smaller. It follows the map's width, not the window's.
- Font: the brand font (Basis Grotesque Arabic) is built into the file, so the brand looks
  the same in every app, whatever font the app uses.
- Colours: set `--nhci-brand-ink` (text and logo) and `--nhci-brand-halo` (the thin outline
  that keeps them legible over any map) on the tag only if a design needs it. The `theme`
  attribute covers light and dark.

## Files

| Path | What it is |
|---|---|
| `nhci-map-brand.js` | The component. Copy this one file. |
| `nhci-map-brand.ts` | The same component as a TypeScript module, for projects that import it. |
| `nhci-map-brand-html.zip` | The HTML snippet: `nhci-map-brand.html` and `fonts/` (the brand font, cut to the brand's letters). |
| `examples/*.html` | One working page per library, with language and basemap buttons, and `plain.html` with every state on a plain background. Serve the folder over HTTP to open them (for example `python -m http.server`). They draw Esri's public tile services for the demo. |
| `screenshots/` | The picture at the top of this guide. |
