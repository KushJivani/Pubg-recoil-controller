# KJ: PUBG Recoil Controller

**KJ Recoil and Overlay.** Recoil control, an on-screen overlay, map tools and an audio visualizer for
PUBG: BATTLEGROUNDS, in one small Windows app. App made by KJ.

<p align="center">
  <img src="docs/media/tour.gif" width="900" alt="A tour of KJ: Home, Guns, Loadouts, Keys, Map and Distance, Top overlay, Visualizer, About">
</p>

<p align="center">
  <b>Get a key:</b> message <b>kj4402</b> on Discord &nbsp;·&nbsp;
  <b><a href="https://github.com/KushJivani/Pubg-recoil-controller/releases/latest">Download KJ.exe</a></b> &nbsp;·&nbsp;
  <b><a href="docs/media/kj-tour.mp4">Watch the video</a></b>
</p>

Windows 10 or 11. Nothing to install: one `KJ.exe`. A key works on one PC.

## Getting started

1. Download `KJ.exe` from the [latest release](https://github.com/KushJivani/Pubg-recoil-controller/releases/latest) and start it.
2. Paste your key (`KJ-XXXX-XXXX-XXXX-XXXX`) and press **Activate**. KJ checks it once with its licence
   server and then works offline on that PC. A key works on the first PC that activates it.
3. A short setup follows: Simple or Advanced, your PUBG sensitivity (read from PUBG's own settings file), fire
   and aim keys, your first loadout and the overlay.

KJ starts from settings that already work, tuned on the author's PC. Each gun profile remembers the
sensitivity it was tuned at, so on your PC it is rescaled to your PUBG sensitivity and the view moves the same.

## What's in it

<details>
<summary><b>Recoil control</b></summary>

- Pulls the mouse down while you fire, along a curve for each gun type: AR, SMG, LMG, DMR and Pistol. The pull
  is the same for every sight: no sight settings to keep track of.
- **Simple mode** shows the pull as sliders with − and + buttons and a short explanation each: overall
  strength, first-shot pull, starting and full pull, time to full pull, sideways pull. **Advanced mode** shows
  every value as an exact number, the curve's points and the per-weapon lists. Both change the same settings;
  switch at the top of the window.
- Loadouts of two guns that follow PUBG's 1 and 2 keys; weapon detection from the gun shown on PUBG's HUD,
  with manual choice as a fallback.
- Training Mode calibration: spray at a wall and it measures the pull, showing before and after.
- Keeps pulling when you jump, press Tab, M or Esc, or free-look.
</details>

<details>
<summary><b>Top overlay</b></summary>

<p align="center"><img src="docs/media/overlay-card.gif" width="900" alt="The top overlay card changing with the gun in hand, fire mode, stance and state"></p>

- A small card at the top of the screen: on or off, your two guns as pictures, stance and fire mode.
- Colours, border, corners, size, position and contents are yours to change; one key hides every overlay.
</details>

<details>
<summary><b>Map, minimap, distance and mortar</b></summary>

<p align="center"><img src="docs/media/distance.gif" width="720" alt="The distance calculator: point A, a live line to the mouse, point B and the distance"></p>

- Markers on PUBG's large map and minimap: vending machines, secret rooms, boats, gliders and more.
  They follow the map while you drag or zoom it, and a small dot shows when the minimap has been found.
- **Distance:** hold Alt on the large map and right-click point A, then point B. A dashed line follows the
  mouse with the live distance.
- **Mortar mode:** the card also shows the height difference you type, the straight-line distance and a
  mortar setting. PUBG's mortar maths isn't confirmed, so the height effect is your own Training Mode
  measurement; without one the setting is the flat distance.
</details>

<details>
<summary><b>Audio visualizer</b></summary>

- Bars, mirror, wave, rings or particles on screen that move with the sound you hear. Off until you switch it on.
- It mixes all sound into one channel first, so it can never show where a sound comes from. Sound is read
  only while it is on and shown; nothing is recorded or sent.
</details>

<details>
<summary><b>Themes, profiles and sharing</b></summary>

- Colour themes (KJ, Neon, Midnight, Crimson, Gold, Forest, Graphite, High contrast) or your own colours.
  The M416 logo in the tray and the window takes the theme's colour, and turns grey while output is off.
- **Share all my settings** makes one code with your guns, loadouts and strengths, and the overlay and map
  look if you want. Never your keys, sensitivity, licence or machine code. Importing shows what is inside
  first, then you replace yours or add the guns.
- Backups of your last saves, restore with one click, import and export as a file.
</details>

## Beta

New features are tried out first in **KJ BETA**: a separate `KJ-Beta.exe`, published as a GitHub
**pre-release**. The newest is [KJ 6.2 beta 8](https://github.com/KushJivani/Pubg-recoil-controller/releases/tag/v6.2-beta.8):
**a new window**. A sidebar with six groups (Play, Recoil, Overlay, Map, Keys, App), one job per page, the main settings
first and the rest in sections that stay folded until you open them; a search box (Ctrl+K) that finds every setting, key and
beta feature; a short tray menu; and every beta feature on the page it belongs to, with *App › Beta* as the index. A page
opens in about 10 ms and a wheel notch takes about 4 ms (measured on the real window on the test PC; the table, next to the
old window's figures, is in the pre-release notes). Every setting of the old window is there, and *App › Appearance* →
**Classic layout** brings the old window back. What KJ does in the game did not change. Measured on default settings with
PUBG closed, not yet in a match. Beta 7 was
**repairs for what was reported from matches with beta 6**. The large map's markers keep up with a map you drag or zoom, the
minimap is found again at once after it was hidden, and holding the map overlay key in play no longer costs speed (**B52**, on
by default; off reads the map as beta 6 did); the window no longer waits while Fast capture (B9) works. Measured on drawn
screens, not yet in a match. Beta 6 added
**the bigger minimap**: KJ looks for PUBG's bigger minimap on the screen and draws the minimap markers inside it (**B50**, on
by default), and the key for the large map's markers can be a toggle instead of a key you hold (**B51**: *Map › Large map*
→ The map key → **Toggle**). Beta 5 added **map and match tools**. It has **B26, a rebuilt minimap tracker** to compare with
the current one: on 34 minimap pictures
taken from recorded video the current tracker locked on none and v2 on 27. In live matches the current tracker does find
the normal minimap, so recorded pictures are harder than the live screen. To try v2: *Map › Minimap* → **Show markers on
the minimap** on, then **B26** on the same page → **On**. Also in beta 5: a landing planner (the jump point on the
plane's path closest to your target), a route ruler with times from speeds you measure yourself, your own mortar height table,
the zone timer read from PUBG's HUD and shown bigger (only what PUBG shows), and marker packs you can share as a file or a code.
It still has the screen readers (beta 4), the Tap and burst Lab and speed (beta 3), the Overlay Studio (beta 2) and the Recoil
Lab, exact patterns and the Recoil Manager (beta 1). `KJ.exe` stays the stable app.

| | |
|---|---|
| ![The beta's new window: Recoil, Guns, with the sidebar's groups and the folded sections](docs/beta/new-window.png) | ![Search in the new window: Enter goes to the setting and marks it](docs/beta/new-window-search.png) |
| ![The beta's index of every beta feature: ID, state, switch and where it lives](docs/beta/new-window-beta.png) | ![The landing planner on PUBG's large map (a drawn scene)](docs/beta/map-landing.png) |

- Everything that changes how KJ pulls or what its overlays do is off (or on Watch only, or acts only when you use it) until
  you switch it on (each feature on its own page; *App › Beta* lists them all);
  at the defaults every press pulls exactly as in KJ 6.1, and the beta's overlays look exactly like 6.1's. Two switches that
  change how the map is read are on: B50 (since beta 6) and B52 (since beta 7). With the normal minimap in view and a large
  map that stands still they draw what KJ 6.1 draws; they do more where 6.1 loses the minimap or trails a moving map.
- The beta keeps its own copy of your settings (copied from KJ on its first start), uses your licence as it is, and
  never changes the stable app's settings, Start with Windows or Start menu shortcut.
- Starting the beta closes `KJ.exe`, and starting `KJ.exe` closes the beta: only one pulls at a time.
- Every beta feature has an ID (B1, B2 …). The pre-release notes say how to test each one. In the beta, **App › Beta →
  Feedback report → Copy it** gives a report to paste in your message (no machine code, key, names or paths in it).

## Screenshots

| | |
|---|---|
| ![Home](docs/screenshots/home.png) | ![Guns in Simple mode](docs/screenshots/guns.png) |
| ![Loadouts](docs/screenshots/loadouts.png) | ![Map and Distance](docs/screenshots/map.png) |
| ![Top overlay settings](docs/screenshots/overlay-settings.png) | ![Audio visualizer](docs/screenshots/visualizer.png) |

## Safe on your PC

- **Network:** KJ makes no network requests at all, except one when you press Activate with a key.
  No update checks, no telemetry, nothing in the background.
- Reads screen pixels only. It never reads or changes the game's memory and never attaches to the game.
- No random "humanising": the same input always gives the same pull.
- Updating keeps everything: start the new `KJ.exe` and it takes over from the old one with your settings,
  licence and backups (from KJmouse in 6.0, KJ 5.x and MousePull too). Its Start menu shortcut is called KJ.

## Troubleshooting

- **"This key is already used on another PC."** A key works on one PC. Message kj4402 on Discord.
- **"Couldn't reach KJ's licence server."** Check your internet and try again, or message kj4402 on
  Discord with the machine code shown in the licence window for an offline key.
- **No map markers:** PUBG must be in borderless or windowed mode, and you hold the map overlay key on the
  large map.
- **No minimap markers:** give it a few seconds in a match; the dot in the minimap's corner shows when it has
  found it. If your HUD is scaled, use "Calibrate the minimap" on the Map page.

> Third-party input tools are against PUBG's rules and can get an account banned. Use at your own risk.

App made by KJ.
