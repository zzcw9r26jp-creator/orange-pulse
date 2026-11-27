# ORANGE PULSE

An independent, unofficial HLE fan dashboard starter.

## Included
- Responsive dashboard and navigation
- Selected five-player roster: Kiin, Canyon, Zeka, Gumayusi, Career
- The five photos supplied in the conversation, used in the same order
- Player profile popups
- Favourite players saved in the browser
- Player search
- English/Korean toggle for the main dashboard labels
- Light/dark appearance toggle
- Placeholder sections for schedule, videos and records

## Run locally
Open `index.html` in a browser. For local development, you can also run:
```bash
python -m http.server 8000
```
Then visit http://localhost:8000.

## Deploy
This is a static site. You can deploy the folder to Vercel, Netlify, or GitHub Pages. On Vercel, choose the project folder and use the static/no-build setup (no build command; output directory `.`).

## Important data note
Schedule, match results, live status, videos and player statistics are intentionally not fabricated. Those sections show connection-needed messages until an official/trusted data source and API credentials are configured.

## Next integration steps
1. Create a separate Supabase project for ORANGE PULSE.
2. Add tables for players, matches, videos, player_stats and announcements.
3. Add secure server-side functions for any third-party API keys.
4. Connect official schedule/video/statistics sources.
5. Replace the sample roster metadata only if the roster changes.

This is an unofficial fan project and is not affiliated with or endorsed by Hanwha Life Esports.
