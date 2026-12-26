# xyzterm-web

The public website for [xyzterm](https://github.com/vxyzview/xyzterm), a terminal-only Android app that runs a real Debian Linux environment through [tawcroot](https://github.com/wmww/tawc) — no root, no unlocked bootloader, no custom ROM.

Static HTML, CSS and JavaScript, no build step. Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server
```

Published with GitHub Pages from the `main` branch at <https://vxyzview.github.io/xyzterm-web/>.

The content mirrors the xyzterm repository at version 1.1.3: `README.md` for the feature, engine and build facts, `CHANGELOG.md` for the release history, and `docs/` for keybinds and contribution notes. Update this site when those change. The theme is the app's own M3Y OmColor palette from `core/main/src/main/java/com/xyzterm/theme/PreBuiltThemes.kt`. Screenshots and fonts come from the xyzterm project (GPL-3.0-or-later).
