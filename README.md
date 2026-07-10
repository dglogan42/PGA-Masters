# PGA Tour Tracker 2026

A full-season PGA Tour tracker with live leaderboards, schedule, FedEx Cup standings, OWGR rankings, player directory, and the original Masters Fan Zone experience.

![PGA Tour 2026](https://img.shields.io/badge/Season-2026-006747?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20JS-f7df1e?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Overview

This project started as a Masters Tournament fan experience (birdie animations, memes, Augusta course map) and has been expanded into a **complete 2026 PGA Tour tracker**. It covers the full FedEx Cup season — 48 events, live leaderboards, standings, and player stats — while keeping the original Fan Zone intact.

## Features

### Tour Tracker
- **Dashboard** — current tournament, live leaderboard preview, recent results, FedEx & OWGR top 5
- **Live Leaderboard** — full field with round-by-round scores and hole-by-hole scorecards
- **Schedule** — all 48 PGA Tour events with majors, signature events, winners, and status filters
- **Standings** — FedEx Cup points and Official World Golf Ranking (OWGR)
- **Players** — searchable directory with season wins, points, and rankings
- **Auto-refresh** — live data syncs every 2 minutes

### Masters Fan Zone
- Birdie flock animations, hazard memes, and interactive Augusta course map
- Simulated leaderboard, live scorecard, and championship shot feed
- Bird Storm, auto birdie feed, and full-screen meme overlays

## Quick Start

No build step, npm, or API keys required.

```bash
git clone https://github.com/dglogan42/PGA-Masters.git
cd PGA-Masters
python3 -m http.server 8765
```

Open [http://localhost:8765](http://localhost:8765).

You can also open `index.html` directly in a browser, but live ESPN data works best when served over HTTP.

## Views

| View | What you get |
|------|--------------|
| **Dashboard** | Live tournament hero, top 10 preview, recent winners |
| **Leaderboard** | Full field — click any player for hole-by-hole scorecard |
| **Schedule** | Filter by majors, signature events, completed, or upcoming |
| **Standings** | Toggle FedEx Cup vs OWGR rankings |
| **Players** | Search and browse 100+ tracked players |
| **Fan Zone** | Original birdie/meme Masters experience at Augusta National |

## Project Structure

```
PGA-Masters/
├── index.html    # App shell, navigation, all views
├── style.css     # Augusta theme + tracker UI
├── data.js       # 2026 schedule, FedEx Cup, OWGR seed data
├── api.js        # ESPN live data client
├── tracker.js    # Main tracker application
├── fanzone.js    # Masters Fan Zone experience
├── README.md
└── LICENSE
```

## Data Sources

| Data | Source |
|------|--------|
| Live leaderboards & scorecards | [ESPN public API](https://site.api.espn.com/apis/site/v2/sports/golf/pga/scoreboard) |
| Season schedule & FedEx standings | Seeded from ESPN tournament results |
| Fan Zone simulations | Bundled Augusta National seed data |

Live data is fetched client-side from ESPN. Schedule and FedEx Cup standings are pre-computed from completed 2026 tournaments and refresh on page load.

## Tech Stack

- Plain HTML, CSS, and JavaScript — no framework, no npm
- [Google Fonts](https://fonts.google.com/) — Playfair Display, DM Sans, Cormorant Garamond
- ESPN API for live PGA Tour leaderboards and scorecards
- SVG course map with CSS-driven bird and particle animations

## Development

To customize seed data, edit the `PGA_DATA` object in `data.js`:

- `tournaments` — season schedule, winners, major/signature flags
- `fedexStandings` — FedEx Cup points table
- `owgr` — world ranking list
- `players` — player directory entries

Live API calls are handled in `api.js` with a 60-second client-side cache. Auto-refresh interval is set in `tracker.js` (default: 2 minutes).

## License

MIT — see [LICENSE](LICENSE).

## Acknowledgements

- The Masters Tournament and Augusta National Golf Club are trademarks of their respective owners
- Unofficial fan project — not affiliated with the PGA Tour, Augusta National, or ESPN
- Golfer names used for parody, meme, and fan-tribute purposes in Fan Zone mode

## Multi-platform (web · iOS · Android · Windows · Mac · Linux)

This app is a **Progressive Web App (PWA)** — installable from the browser on phones and desktops.

| Platform | How |
|----------|-----|
| **Web** | Any modern browser |
| **iOS** | Safari → Share → **Add to Home Screen** |
| **Android** | Chrome → **Install app** / Add to Home screen |
| **Windows / Mac / Linux** | Chrome or Edge → Install from address bar |

```bash
npm start
# → http://localhost:3473
# Use the Network URL on a phone (same Wi‑Fi)
```

Serve over **HTTPS** (or localhost) for install + offline. Core files are cached by `sw.js`.


## Media policy

Ship original / free UI art only. Do not commit scraped site dumps, broadcaster logos, or third-party product images.
