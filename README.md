# Cupid's Little Love Letter ♡

A four-scene romantic mini-game and letter, built with HTML, CSS, vanilla JS, Canvas, SVG and optional GSAP. No backend or installation required. The supplied original SVG cartoons work even without personal photos.

## Run it in VS Code
1. Extract the ZIP and open the `cupids-love-letter` folder in VS Code.
2. Install the Live Server extension if you haven't already.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Move the mouse toward the envelope (or touch and drag on mobile). After aiming begins, the bow shoots every two seconds. For keyboard access, use **Aim for me**.

## Personalize
Open `script.js`, and edit the `CONFIG` object at the very top: names, months together, optional anniversary date, text, photos, music, and animation timings. The default letter is the requested first-month message. If the anniversary differs, edit the letter too. The NO button hops to a new position each time it is clicked or tapped; YES remains the same size.

### Photos
Put your own images in `assets/images/` as `photo1.jpg` through `photo8.jpg`, or edit `imagePaths` in CONFIG to use your own filenames. The included `illustration1.svg` through `illustration8.svg` are original placeholder cartoons. If a JPG is not present, the corresponding SVG loads automatically. Use only photos you have permission to share.

### Music
Put an audio file you have permission to use online in `assets/music/no-other-heart.mp3`. The requested song is **No Other Heart — Mac DeMarco**. The copyrighted recording is not included. Music starts on the first click/touch/keyboard interaction (subject to browser policy), not mouse hover. The music button pauses/resumes playback; a missing track does not break the experience. Use a properly licensed track for public hosting.

## Publish
**GitHub Pages:** create a repository, upload the contents of this folder (index.html must be at the root), then in Settings → Pages choose Deploy from a branch, main and /(root). Once deployed, open the URL provided by GitHub. Do not upload private photos or an unlicensed song to a public repository.

**Netlify:** sign in and use its manual deploy option to upload the extracted project folder. Open the generated site URL and share it with her. Both methods publish a static site; a hard-to-guess URL is not access control.

Google Fonts and GSAP are loaded from CDNs. If internet access is unavailable, system fonts and native Web Animations provide fallbacks. The project itself does not need network access to run the core features.

## Files
- `index.html` — four connected scenes, audio and dialogs
- `style.css` — responsive design, CSS animations and 3D cards
- `script.js` — settings, game loop, collisions, transitions, cat and confetti, typewriter, gallery, audio and replay
- `assets/images/` — eight original SVG cartoon cards; add your own pictures here
- `assets/music/` — add your permitted MP3 here
