# Paskuhan 2026

A phone-first Filipino Christmas street. Tap a window and it glows, its string lights switch on, a short story appears and one note of *We Wish You a Merry Christmas* beeps, like the singing Christmas lights of the late 1990s. Light all thirty and the whole tune plays.

**Open it:** https://janon26.github.io/paskuhan2026/

## Run it locally

Plain HTML, canvas and JavaScript, with nothing to install or build. Serve the `site` folder with any static server:

```sh
python -m http.server 8000 --directory site
```

Then open http://localhost:8000.

## Where things are

| File | What it holds |
| --- | --- |
| `site/js/windows.js` | The thirty windows: position and story |
| `site/js/song.js` | The tune, note by note, and its speed |
| `site/js/audio.js` | The square-wave beep |
| `site/js/scenes.js` | The drawing behind each window |
| `site/js/street.js` | Houses, church, belén, plaza and light strings |
| `site/js/life.js` | The taho vendor, the Angkas ride, the dog and cats and the church clock, and what they say when tapped |
| `site/js/main.js` | Tapping, swiping, lights and the finale |

Every push to `main` publishes the `site` folder to GitHub Pages.

The typeface is Sorts Mill Goudy, under the SIL Open Font License (`site/fonts/OFL.txt`).
