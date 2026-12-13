# Family Pocket

A Home Assistant dashboard card for phones. Weather, a family calendar, dinner and a daily joke scroll above a fixed navigation bar. Choose entities and calendar sources in the visual card editor. Setup requires no YAML.

## Install with HACS

1. Open HACS → ⋮ → Custom repositories.
2. Add `https://github.com/diggindog/family-pocket-card` as a **Dashboard** repository, then download **Family Pocket**.
3. Refresh Home Assistant. Create a dashboard with a **Panel** view and add **Family Pocket** as its only card.
4. Use the visual editor to select your weather entity, calendars, dinner sensor and joke sensor.

## Test local changes

Edit `family-pocket-card.js` and refresh `dev/preview.html` in your browser. It loads that file directly and uses sample entities. Run `node --check family-pocket-card.js` for a syntax check.

To test with real Home Assistant entities alongside the HACS version, run `node dev/build.cjs`. Upload `.dev/family-pocket-card-dev.js` to Home Assistant's `www` directory, register `/local/family-pocket-card-dev.js?v=1` as a JavaScript module under Settings → Dashboards → Resources, and add **Family Pocket (Dev)** to a separate Panel view. Increment the resource URL version after each upload to refresh the browser cache. The generated bundle stays in the local checkout.
