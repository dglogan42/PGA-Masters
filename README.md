# Masters PGA Tour · Birdie Watch & Meme Green

An interactive fan experience for the **Masters Tournament** at Augusta National — live-style leaderboard, sponsor promos, golfer memes, and a flock of birds that takes flight every time someone cards a birdie.

![Masters 2026](https://img.shields.io/badge/Masters-2026-006747?style=flat-square)
![Vanilla JS](https://img.shields.io/badge/Stack-HTML%20%2B%20CSS%20%2B%20JS-f7df1e?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- **Birdie flock animations** — birds fly across the screen on every birdie; tap them to pop into feathers
- **Bird Storm** — unleash waves of birds across the championship
- **Hazard & choke memes** — Hit the Rough!, Stuck in the Bunker!, Took a Dunk in the Pond!, Fumbled the Birdie!
- **Golfer meme room** — Tiger Woods, Lydia Ko, Greg Norman, Rory McIlroy, Scottie Scheffler, and Augusta lore
- **Promo tie-ins** — scrolling sponsor ticker and claimable partner cards (Rolex, IBM, Delta, Titleist, and more)
- **Augusta course map** — interactive SVG of all 18 holes; click Hole 12 for Amen Corner
- **Leaderboard & green jacket card** — simulated moving-day standings with birdie counts
- **Championship shot feed** — birdies, rough, bunkers, pond dunks, and fumbles logged in real time
- **Live scorecard** — click birdie, par, or bogey cells to trigger matching effects

## Quick Start

No build step or dependencies required.

```bash
cd masters-pga
python3 -m http.server 8765
```

Open [http://localhost:8765](http://localhost:8765).

You can also open `index.html` directly in a browser.

## Usage

| Action | What happens |
|--------|--------------|
| **Simulate Birdie** | Random player birdies a hole; birds fly; meme burst; feed update |
| **Bird Storm** | Mass bird release across the screen |
| **Hit the Rough!** | Rough particles, hazard meme, +1 on the leaderboard |
| **Stuck in the Bunker!** | Sand explosion + screen shake |
| **Took a Dunk in the Pond!** | Water splash at Amen Corner (Hole 12) |
| **Fumbled the Birdie!** | Lip-out effect; birds flee the green |
| **Drop a Meme** | Random full-screen meme burst |
| **Auto Birdie Feed** | Auto-mixes birdies, fumbles, and hazards |
| **Meme chips** (sidebar) | Fire any meme and its linked effect |
| **Promo Claim** | Unlock a sponsor meme + bonus birds |
| **Scorecard cells** | Birdie → flock · Par → fumble · Bogey → hazard |
| **Course map holes** | Select a hole; Hole 12 triggers Amen Corner |

## Project Structure

```
masters-pga/
├── index.html   # App shell and layout
├── style.css    # Augusta theme, animations, responsive layout
├── app.js       # Data, simulations, birds, memes, promos
├── README.md
└── LICENSE
```

## Data

Bundled seed data for a fictional **90th Masters (2026)** at Augusta National:

- 18 named holes with par, yardage, and map coordinates
- 8-player leaderboard (Tiger Woods, Lydia Ko, Scottie Scheffler, Greg Norman, and others)
- 20+ memes and 8 sponsor promos

Scores and events are simulated in the browser — no live API is connected. Edit the `PLAYERS`, `HOLES`, `MEMES`, and `PROMOS` arrays in `app.js` to customize.

## Tech Stack

- Plain HTML, CSS, and JavaScript (no framework, no npm)
- Google Fonts — Playfair Display, DM Sans, Cormorant Garamond
- SVG course map with CSS-driven bird and particle animations

## License

MIT — see [LICENSE](LICENSE).

## Acknowledgements

- The Masters Tournament and Augusta National Golf Club are trademarks of their respective owners; this is an unofficial fan project
- Golfer names used for parody, meme, and fan-tribute purposes
- Not affiliated with the PGA Tour, Augusta National, or any official sponsor