1. git clone https://github.com/wheresryan22/anatomy repo (next to a `work/` folder holding these files; build.mjs imports ../repo/kit).
2. node build.mjs && node build.mjs --dark
3. node render.mjs $PWD/gear-bench.html $PWD/frames 240 2   (Playwright, global install)
4. python3 cards.py, then the ffmpeg commands in README section "Samples" order: intro (zoompan on A_bg.png + A_txt.png), gear (B.png + frames), end card (C.png), concat with launch/media/narration/music-bed.wav.
