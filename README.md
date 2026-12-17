# NOVA REALM — Browser Prototype

NOVA REALM is a futuristic, browser-based 3D virtual-world prototype.

## Run it
Because `app.js` uses JavaScript modules, open the folder through a local web server (not by double-clicking `index.html`).

### Python
```bash
python -m http.server 8000
```
Then visit http://localhost:8000

### VS Code
Install the Live Server extension, right-click `index.html`, and choose "Open with Live Server".

## Current prototype features
- Responsive futuristic landing page
- Interactive Three.js 3D scene
- Third-person movement (W/A/S/D), jump (Space), mouse look
- Add and remove blocks
- Build / explore mode toggle
- Fullscreen view

## Important: prototype vs. worldwide launch
This is a working front-end prototype, not yet a production multiplayer platform. Accounts, cloud saves, moderation, payments, user-generated asset storage, and real-time multiplayer require a trusted backend and security rules.

## Recommended production roadmap
1. **Identity:** Supabase Auth (email / OAuth), profiles, age-appropriate onboarding.
2. **World persistence:** PostgreSQL world metadata + object storage for assets; server-side validation.
3. **Multiplayer:** authoritative game server with WebSockets (e.g. Colyseus), room matchmaking, rate limits.
4. **Creator tools:** grid snapping, undo/redo, asset library, publish/unpublish, versioning.
5. **Safety:** reporting, block/mute, moderation queue, chat filters, privacy controls, parental controls where appropriate.
6. **Launch:** HTTPS domain, CDN, backups, error monitoring, load tests, privacy policy, terms, community rules.

## Suggested stack
- Frontend: Vite + Three.js / React
- Auth & database: Supabase
- Realtime multiplayer: Colyseus + WebSocket server
- Hosting: Vercel for frontend; a persistent server host for multiplayer


## NOVA STRIKE shooter prototype
Open `shooter.html` through the same local web server. It includes a first-person arena, AI target bots, pulse rifle, ammo/reload, dash, shield, waves, hit counter and accuracy. This is single-player prototype gameplay, not network multiplayer.
