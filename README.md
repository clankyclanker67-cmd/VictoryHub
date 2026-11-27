<p align="center">
  <img src="assets/readme-banner.jpg" alt="Victory Hub" width="100%" />
</p>

<p align="center">
  <b>Windows launcher for the VIctory forks — Grand Theft Auto VI on PC.</b><br />
  English · Français
</p>

---

> **Victory Hub does not provide the game.** Please buy Grand Theft Auto VI on release day to stay within the law, and only use a copy you own. Not affiliated with Rockstar Games or Take-Two.

Victory Hub is an Electron front-end. All the heavy lifting (clone, build, shaders, launch) is done by `engine/victory-launcher.ps1`.

## Download

`dist/Victory Hub 1.1.0.exe` — portable, single file, nothing to install.

Building a VIctory fork needs **Git**, **Rust (cargo)** and **MSVC Build Tools**. The Versions page shows their status.

## Features

- **Instant start**: a small loading window shows up right away; the main window opens on the last known state, then refreshes in the background.
- **Integrated title bar**: no Windows title bar, the app's top bar is draggable and the native buttons sit on top of it.
- **English by default, French available** (Settings → Language, or the EN/FR switch of the setup assistant).
- **Setup assistant on first launch**: game folder (auto-detects `game_scarlett_master.exe`), already-built VIctory folders to import, recommended version for your GPU, preset.
- **Suggestions read from [PortWatch](https://portwatch-vi.xyz/)**:
  - *PortWatch top 3*: the projects closest to playable, scored like the site does;
  - *Popular forks*: the 3 most-starred forks (over 5 stars) of each of those 3 projects;
  - *GitHub search*: most-starred repositories for `victory language:rust` (editable in Settings, one search per line);
  - *Suggested preset*: from the fps PortWatch measured for your version, or for the best project matching your GPU.
- **Loading screen** while the game starts, then an **in-game screen**: FPS, ms/frame, draws/s, draws/frame and an fps graph (read from the VIctory window caption and engine log), preset, GPU, CPU, game memory, free RAM, play time, and a **Close the game** button.
- **Discord Rich Presence**: *Launching GTA VI in Victory Hub !* then *Playing GTA VI* with play time, under the official Grand Theft Auto VI Discord app (real name and icon). Can be turned off in Settings.
- **PC tracker**: trailer → console release → PC announcement → PC release → GTA Online, news and Rockstar fixes (`tracker.json`).
- **PortWatch** embedded in the app.
- Legal reminder on every launch.

## Presets

A preset sets:
- **the emulated console**: Series S (1080p) or Series X (4K). Series S is much lighter;
- **the render scale**: lower = more fps, blurrier image;
- **Smooth Motion**: interpolated frames for smoother motion.

Presets live in `presets.json` (`fpsHint` / `warning` accept `{ "en": "…", "fr": "…" }`). *Custom Settings* lets you set everything yourself (`K=V;K=V` free variables).

## PC tracker (`tracker.json`)

```json
{
  "remote": "",
  "updatedAt": "2026-11-27",
  "buyUrl": "https://www.rockstargames.com/VI",
  "patchNotesUrl": "https://support.rockstargames.com/",
  "steps":   [{ "id": "pc-release", "label": { "en": "PC release", "fr": "Sortie PC" }, "status": "todo", "date": null, "note": { "en": "", "fr": "" } }],
  "news":    [{ "date": "2026-11-19", "title": { "en": "…", "fr": "…" }, "kind": { "en": "Release", "fr": "Sortie" } }],
  "patches": [{ "date": "2026-12-01", "version": "1.01", "title": { "en": "…", "fr": "…" }, "notes": { "en": ["…"], "fr": ["…"] } }]
}
```

- `status`: `done`, `current` or `todo`. **Buy on PC** turns on when `pc-release` is `done`.
- `kind` sets the icon: `Trailer`, `Music`, `Release`, `Patch`, `PC`.
- **Update without rebuilding**: host a `tracker.json` and put its HTTPS URL in `remote`. The launcher fetches it at startup and falls back to the local copy.

## Development

```bash
npm install
npm start                                   # dev
npx electron-builder --win portable --x64   # portable exe in dist/
npm run dist                                # installer + portable (on Windows)
```

The exe icon and version info are written by `build/afterPack.js` (resedit), so the portable build also works from Linux or macOS. The NSIS installer still needs Windows (or wine).

Opening `renderer/index.html` through a local server (e.g. `python -m http.server`) runs the UI on mock data from `dev/`. Add `?first=1` for the first-launch flow, `?lang=fr` for French.

To add a language: copy the `en` block of `renderer/i18n.js`, translate it, and add it to the `cfg-lang` select.

## Layout

```
main.js                  main process: IPC, PowerShell, detection, game status, suggestions, Discord RPC
preload.js               API exposed to the renderer (window.victoryHub)
presets.json             graphics presets
tracker.json             PC tracker data
build/afterPack.js       exe icon + version info
renderer/
  index.html             pages, dialogs, onboarding, loading and in-game screens
  i18n.js                translations (en, fr)
  app.js                 UI logic (+ browser mock)
  theme.css              styles
  splash.html            instant loading window
engine/victory-launcher.ps1   engine (install, launch, shaders, update, uninstall, import, state)
assets/                  VH logo, icons, illustrations
dev/                     mock data for UI work (not packaged)
```

User data lives in `%APPDATA%\victory-hub\` (`config.json`, state and suggestion caches).
