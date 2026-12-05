# KIWI-Extension

Experimental Tampermonkey userscript that adds a compact sidebar fixed to the right edge of Torn pages.

## Features

- **OC activity** on faction member rows: displays each member's percentage of tracked time spent in Organized Crimes, a monochrome bar, crime count, and selected period.
- Configure the API base URL, a token with `oc:read`, the display toggle, and a period from 1–3650 days in **Settings**. The request uses `GET /api/v1/oc/activity?days=N`.
- The API token is stored in Tampermonkey's local storage. Use a narrowly scoped token and keep the userscript private to intended faction users.
- UI colors are strictly black and white.

## Install

Install `tampermonkey/kiwi-extension.user.js` in Tampermonkey. In Settings, enter the site's origin (for example `https://kiwi.example.com`), your `oc:read` token, and enable **Show OC Percentage**.

Install `tampermonkey/kiwi-extension.user.js` in Tampermonkey. This test build makes no network requests.
