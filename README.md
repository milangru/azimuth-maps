# Drawing Azimuth (Bearing) Lines On Maps

A lightweight, browser-based and installable field tool for drawing azimuth (bearing) lines on a satellite map using [Leaflet](https://leafletjs.com/), combined with quick access to an installation photo report generator. Useful for telecom antenna alignment, line-of-sight checks, surveying, and field documentation.

- **Live demo:** [https://milangru.github.io/azimuth-maps/](https://milangru.github.io/azimuth-maps/)
- **Direct APK download:** [Download Azimuth Maps.apk](https://github.com/milangru/azimuth-maps/raw/main/apk/Azimuth%20Maps.apk)

## Features

- **Start Point input** — enter a reference point as `lat, lon` coordinates, fetch your current GPS position (`📍`) with automatic map centering/drawing, or pick a point directly on the map with a center pin (`🎯`).
- **Multiple angles at once** — enter a comma-separated list of azimuth angles (in degrees) to draw several bearing lines from the same start point in a single pass.
- **Optional distance** — specify a line length in meters; if left blank, lines extend relative to the current map view.
- **Draw & Share** — renders azimuth lines with angle labels on the satellite map and generates or shares a URL encoding your current inputs (`start`, `angles`, `distance`).
- **Hide Controls** — collapses the input panel for an unobstructed view of the map.
- **Installation Photo Report Tool** — includes quick menu access to the companion [Installation Report app](https://milangru.github.io/izvestaj-ericsson/) for capturing, organizing, and exporting site installation photos and reports.
- **PWA & Android APK** — installable directly from the browser as a Progressive Web App (with offline caching of loaded map tiles) or via the Android APK package.

## Android APK & Installation

### Direct Android APK
Download and install the Android package directly:

- **APK file:** [`apk/Azimuth Maps.apk`](https://github.com/milangru/azimuth-maps/raw/main/apk/Azimuth%20Maps.apk)

On Android, download `Azimuth Maps.apk`, allow installation from unknown sources for your browser or file manager if prompted, and install the app.

### Progressive Web App (PWA)
You can also install the app straight from the browser without downloading an APK:
1. Open [https://milangru.github.io/azimuth-maps/](https://milangru.github.io/azimuth-maps/) in a supported browser (such as Chrome on Android or desktop).
2. Select **Install app** / **Add to Home screen** from the browser menu or address bar.

## Usage

1. Open the [live demo](https://milangru.github.io/azimuth-maps/) or launch the installed app.
2. Enter the **Start Point** as latitude and longitude (e.g. `45.238366 19.842254`), use `📍` for current GPS coordinates, or use `🎯` to pick a spot on the map.
3. Enter one or more **Angles** in degrees, separated by commas (e.g. `40, 120, 250`).
4. (Optional) Enter a **Distance** in meters to control how long the drawn lines are.
5. Click **Draw** (if angles are already set when using GPS, lines are drawn automatically).
6. Use **Share** to share or copy a URL with your current settings, **Hide Controls** to view the map without the panel, or open the site menu to switch to the **Installation Photo Report** tool.

## Tech Stack

- [Leaflet.js](https://leafletjs.com/) for interactive map rendering
- Satellite basemap tiles
- Static HTML/CSS/JavaScript with Web App Manifest and Service Worker support
- Hosted via GitHub Pages

## Running Locally

Since this is a static site, you can run it locally with any simple web server, for example:

```bash
git clone https://github.com/milangru/azimuth-maps.git
cd azimuth-maps
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## License

This project is licensed under the [GNU General Public License v3.0](https://www.gnu.org/licenses/gpl-3.0.html) (GPL-3.0).

You are free to use, study, modify, and redistribute this software, provided that any derivative works are also distributed under the same license. See the [LICENSE](LICENSE) file for the full license text.