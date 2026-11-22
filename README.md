# harver.in

Source of [harver.in](https://harver.in), the portfolio of Harsh Verma. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages from the `main` branch.

- `index.html`, `404.html`: the pages
- `assets/style.css`, `assets/app.js`: styles and behaviour (bump `?v=N` in the HTML when they change)
- `assets/img/`: hero art and screenshots (WebP), `assets/fonts/`: Barlow (SIL Open Font License), `assets/icons.svg`: brand icons from Simple Icons (CC0)
- `tools/build_art.py`: draws the decorative SVGs in `assets/art/` (Rubik's cube, WASD keys, speech bubble, loss card, epoch burst, manga focus lines)
- `tools/build_assets.py`: rebuilds the hero art, social image, favicons and screenshots (run from PowerShell)
- `DESIGN.md`: design read, dials and the reason for each choice

Run locally: `python -m http.server 8767`, then open http://localhost:8767.
