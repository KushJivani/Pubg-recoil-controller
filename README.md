<p align="center"><img src="docs/assets/kj-wordmark.png" height="110" alt="KJ"></p>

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
  mouse with the live distance. On all maps, Rondo included since 6.1.1.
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

New things are tried out first in **KJ BETA**: a separate `KJ-Beta.exe`, published as a GitHub **pre-release**. The newest
is [KJ 6.2 beta 21](https://github.com/KushJivani/Pubg-recoil-controller/releases/tag/v6.2-beta.21). Since beta 10 it has gained:

- **Auto recoil control (off until you switch it on).** KJ picks the pull from everything it reads on the screen (gun,
  attachments, sight, stance) and tunes each gun's pull from your sprays in matches, a few percent a spray (*Guns › Auto recoil
  control*, or its switch on Home).
- **Scope zoom (off until you switch it on).** Aim and press the zoom key: a round lens fixed in the middle of the screen shows
  the middle 1.5, 2, 3 or 4 times larger, one step a press, with a plus sign over the very middle (*Overlay › Scope zoom*). Beta 15
  stopped it drifting; a sharper picture of KJ's own can be switched on (heavier: beta 17 made it off at first after beta 16 lagged).
  It can't add detail PUBG didn't draw.
- **The new logo:** the letters KJ in 3D. When you stop aiming, the scope zoom goes back to off (beta 18).
- **Updates from inside KJ** (beta 21): Settings › Updates and a notice on Home tell you when a newer beta is out; Update downloads it, checks it against GitHub's own SHA-256, and starts it with your settings. Install beta 21 once; later versions come from inside KJ.
- **Calibrate a gun: no recoil.** One button (*Guns › Measure a gun*). KJ says each step in the game: hold still, empty 10 magazines
  at a wall in Training Mode, then 3 more while it pulls. It saves the result and uses it by itself.
- **Rapid fire, an auto clicker (off until you switch it on).** Hold the right mouse button, then the left: KJ clicks at the pace
  you set, from 20 to 1000 ms, until you let go (*Guns › Recoil › Rapid fire*).
- The distance and mortar calculator also works with *Faster screen pictures* switched on.
- The legend is gone from the big map: the list of the kinds of marks at the bottom left, together with its switch.

None of auto recoil control, the scope zoom, the calibration and rapid fire has been tried in a match yet. What beta 10 brought:

- **A new menu.** Six places: Home, Guns, Map, Overlay, Keys and Settings. Each is a few cards with a picture and one sentence.
  Click a card and it opens with the few settings that matter; the rest is behind "+" lines, and the search box (Ctrl+K)
  finds everything. The old window is still there: *Settings › This window › More settings* → **Classic layout**.
- **The map stays right.** The marks leave the screen together with PUBG's map. They hold their place when the zone turns the map
  blue, under vehicle and teammate icons, zoomed all the way in, and at the edge of the map; the minimap too.
- **The mortar calculator measures from where you are.** Open the big map, hold Alt and point: the metres from you, live. A
  right-click keeps them, also after you close the map. It says when a mortar can't reach that far.
- **Make it yours.** Your own colours and font, bigger text, cards you can hide, reorder and pin to Home, a place and a size for
  everything KJ draws over the game, and twelve ready-made looks for the top bar.

| | |
|---|---|
| ![The beta's new menu: its six places](docs/beta/menu.png) | ![The Map place with the distance card open](docs/beta/menu-map.png) |
| ![The mortar calculator on a drawn map: a line from you to the target, and the metres](docs/beta/mortar.jpg) | ![The landing planner on PUBG's large map (a drawn scene)](docs/beta/map-landing.png) |

From the earlier betas: a Recoil Lab that measures a gun's pattern from your own wall sprays, a designer for the top bar, screen
readers for your sight, stance and magazine, a landing planner, a route ruler and the zone timer shown bigger. *Settings › Beta
tests* lists every one with its switch.

- What changes how KJ pulls is off until you switch it on: at the defaults every press pulls exactly as in KJ 6.1.
- Tested on recordings and drawn screens; **most of it still needs a real match to confirm**. Tell me what you see on Discord
  (kj4402). *Settings › Beta tests* → **Copy a report** has no machine code, key, name or path in it.
- The beta keeps its own copy of your settings, uses your licence as it is, and never changes the stable app's settings.
- Starting the beta closes `KJ.exe`, and starting `KJ.exe` closes the beta: only one pulls at a time. `KJ.exe` stays the stable app.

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
