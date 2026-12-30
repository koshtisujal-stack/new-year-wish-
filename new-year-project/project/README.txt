RUN: easiest is to open Our-New-Year.html (needs internet for Three.js/GSAP).
Project folder: in project/ run  python -m http.server 8000  then open http://localhost:8000
PHOTOS: photos.js holds the list. Put files in assets/images and write e.g.
  const PHOTOS=['assets/images/photo1.jpg','assets/images/new.jpg'];
(Path/URL photos need the local server; web URLs must allow cross-origin use.)
MUSIC: save your song as assets/music/bg.mp3 (server version). Without it a soft built-in melody plays.
All sound effects are generated in code, so assets/sounds is empty.
CONTROLS: WASD/arrows move, drag to look, Q/E balloon up/down, click a photo to enlarge.
