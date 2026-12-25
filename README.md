# Onnu, Randu, Moonnu

**Ammu's Chaayakkada** is an isometric tea shop game: ten days of brewing, cooking, fetching, delivering and upgrading, for customers who order in Malayalam. Pictures on the orders fade out as you learn each word. Thirty short practice games are included too. Plain HTML, CSS and JavaScript with no build step.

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
| `js/art.js` | Loads the sprite sheets and picks the right picture for each word, person and animal |
| `art/` | Rendered sprite sheets and seamless ground textures |
| `tools/art/` | The 3D models and the renderer that makes `art/` |
| `js/shell.js` | Menus, prompts, hints, stars, saved progress, input |
| `js/kada.js` | The tea shop game: village map, stations, customers, the ten days (`DAYS_`), star targets (`GOALS`) and upgrades (`UPS`) |
| `js/game-ammu.js`, `js/game-teashop.js`, `js/game-boat.js` | The practice games, ten levels each |

## Changing the art
The pictures are 3D models described in Python (`chars.py`, `icons.py`, `props.py`, `kada.py`) and rendered to isometric sprites by a small C renderer. It needs gcc, numpy, Pillow and OpenCV.

```
cd tools/art
gcc -O3 -march=native -ffast-math -fopenmp -shared -fPIC -o r.so r.c -lm
python3 tex.py && python3 build.py   # about 4 minutes, writes out/
cp out/* ../../art/
```

Progress is saved in the player's own browser. Spoken Malayalam uses the device's own `ml-IN` voice if it has one; otherwise the speaker button is hidden.

## Tutorials

Every level and every shop day has a guided practice round. The lessons are in `js/tutorial.js`: what Grandmother says, how many moves to practise, and whether time waits. The hand follows the level's own `aim()`. Nothing in a lesson affects stars, money or the phrasebook.

## Decorations and the endless day

`DECOR` in `js/kada.js` lists what players can buy to change how the shop looks; each adds 6% to tips. Their models are in `tools/art/decor.py`. Day 11, "Open all hours", has no clock and ends when five customers have left.
