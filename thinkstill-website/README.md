# THINKSTILL Website

A responsive, static website for ThinkStill Technology. Built with HTML, CSS, vanilla JavaScript, and Vite.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL shown in the terminal.

## Build

Run `npm run build`. Vite creates the production website in `dist/`.

## Deploy to Vercel

1. Upload this folder to a GitHub repository, or import the repository in Vercel.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite automatically. Confirm: Build Command `npm run build`; Output Directory `dist`.
4. Click **Deploy**. The included `vercel.json` also supplies these settings.

You can also deploy using the Vercel CLI after installing it: `npx vercel` (preview) or `npx vercel --prod` (production).

## Hero video

The home page hero fills the whole screen with `public/videos/hero.webm` as its background (about 1920x1080; under 8 MB works well). It plays silently on a loop and does not autoplay for visitors who have reduced motion turned on. Until the file exists, the hero shows a dark placeholder. The video is dimmed so the white text stays readable; to make it lighter or darker, change `--hero-dim` (0 to 1, default 0.42) near the end of `src/css/sections.css`. Use a clip that is 10 to 20 seconds long and loops cleanly.

## Project photo library

The supplied MUCAS-4H and dehydrator photos are organized in `public/images/Hydrophonics/` and `public/images/Dehydrator/`. Original files use descriptive project-and-subject names; resized, compressed JPEG copies (maximum 1600px on the long side) for the website are in each folder's `web/` subfolder. The duplicate hydroponics greenhouse photo is kept as `hydroponics-greenhouse-overview-duplicate.jpg` for reference and is not shown in the galleries.

The website uses the JPG and PNG copies. HEIC originals are retained in the source folders but are not displayed because browser support is inconsistent; convert them to JPG before adding them to a page. Photo captions and the credited dehydrator photos are documented in the relevant HTML page.

Other photo placeholders still use files in `public/images/`: `power.jpg`, `cap-1.jpg` to `cap-4.jpg`, `about.jpg`, `faq.jpg`, and `contact.jpg`. Photos are cropped to fit their boxes; about 1600px on the long side and under 500 KB each keeps the site fast.

## Code layout

- `src/css/`: `base.css` (colors, type), `components.css` (buttons, tags, placeholders), `sections.css` (home page), `product.css` (technology pages), `animations.css`, `responsive.css`. Colors are the variables at the top of `base.css`; the lime accent is `--lime`.
- `src/js/`: `photos.js` (placeholders), `video.js` (hero video), `ui.js` (accordion and gallery arrows), `animations.js`, `nav.js`, `inquiry.js`.

## Pages

- `index.html`: home page
- `mucas-4h.html`: MUCAS-4H details and history
- `hybrid-solar-dehydrator.html`: Hybrid Solar Dehydrator details and history

Each technology page lists its sources at the bottom. Edit the text directly in the HTML file. Vite builds all three pages (see `vite.config.mjs`).

## Functional notes

- Navigation, form validation, clipboard copy, and inquiry text download work in the browser.
- The inquiry form prepares a message locally; it does **not** send email or store submissions on a server. To receive inquiries automatically, connect a form service or provide a destination email and configure a backend/form endpoint.
