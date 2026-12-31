# A Year of Us — personal photo website

A six-chapter, starry-night React/Vite website. Your uploaded photos are already included in `public/photos/`, including the final keepsake photo used in the letter and final reveal.

## Add the two songs

The project does not include copyrighted recordings. To enable playback, add MP3 files that you have the right to use:

- `public/music/chann-udta-teer.mp3` — Chann (Udta Teer)
- `public/music/be-inteha-race-2.mp3` — Be Inteha (Race 2)

The matching play buttons are already wired up. Until the MP3s are added, the rest of the site works normally.

## Run locally

1. Install Node.js (LTS) from https://nodejs.org/.
2. Open this folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Publish with GitHub + Netlify

1. Create a new **public or private** repository on GitHub. Do not add a README or other files if you are uploading this complete folder.
2. In VS Code, open this project folder and use Source Control → Initialize Repository, stage all files, commit, then Publish to GitHub. Or use the Git commands below.
3. In Netlify, choose **Add new site → Import an existing project → GitHub**, authorize GitHub, and select this repository.
4. Build settings should be:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **Deploy**. Netlify will give you a public `*.netlify.app` URL.
6. After later edits, commit and push to GitHub; Netlify will redeploy automatically.

### Git commands (optional)

Run these from the project folder after creating an empty GitHub repository. Replace `YOUR-GITHUB-USERNAME` and `YOUR-REPOSITORY`:

```bash
git init
git add .
git commit -m "Create our little universe"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## Personalize the words

Edit the text in `src/main.jsx`. The photo memories are in `public/photos/`. The final letter photo is `public/photos/final-letter-photo.webp`.

## Notes

- Music starts only after a visitor clicks a play button, because browsers commonly block autoplay.
- The NO choice remains available. Its label changes to “Please, one more time?” after the first click; a second click shows a respectful goodbye note.
- The website is client-side only; it does not collect or send visitor information.


## Music included
- `public/music/chann-song.mp3` plays on the memory movie page.
- `public/music/alfaz-song.mp3` plays on the final page (after the visitor presses Play Alfaz).
