# Onnu, Randu, Moonnu

Three isometric browser games that teach Malayalam, ten levels each. Plain HTML, CSS and JavaScript with no build step.

**Play:** https://rohit-m.github.io/onnu-randu-moonnu/

## Hosting on GitHub Pages
In the repo: Settings, Pages, Deploy from a branch, `main`, `/ (root)`. Every push to `main` updates the site.

## Or on Vercel
- Command line: run `npx vercel --prod` in this folder and accept the defaults.
- Or push the folder to a GitHub repo and import it in Vercel. Framework preset: Other. No build command. Output directory: leave empty.

To play locally, open `index.html` in a browser.

## Where things are
| File | What it holds |
| --- | --- |
| `js/words.js` | Every word: script, pronunciation, English, picture. Fix or add vocabulary here. |
| `js/engine.js` | Isometric drawing, camera, effects, sound, speech |
| `js/sprites.js` | All the artwork, drawn in code |
| `js/shell.js` | Menus, prompts, hints, stars, saved progress, input |
| `js/game-ammu.js`, `js/game-teashop.js`, `js/game-boat.js` | The ten levels of each game |

Progress is saved in the player's own browser. Spoken Malayalam uses the device's own `ml-IN` voice if it has one; otherwise the speaker button is hidden.
