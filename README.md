# Jinxwood

The website for Jinxwood, the gaming brand of Evolonix LLC: <https://jinxwood.com>.

A small static site: a home page, a games index, a press and brand kit page, a wallpapers page, and privacy and terms pages. Each game has its own set of pages under `/games/<slug>`; Pinochle: Two-Handed has a home page, the complete rules, support, a privacy policy and terms of use.

## Stack

React 19, Vite 8, TypeScript, Tailwind CSS 4, and file-based routing from [`@evolonix/react-router-next`](https://www.npmjs.com/package/@evolonix/react-router-next) (routes live in `src/app/**/page.tsx`). It is the same toolchain as jasonruesch.dev. Hosted on GitHub Pages.

## Develop

```bash
nvm use
```

```bash
npm install
```

```bash
npm run dev
```

| Script                     | What it does                                                     |
| -------------------------- | ---------------------------------------------------------------- |
| `npm run dev`              | Dev server                                                       |
| `npm run build`            | Type-check, build, then write a static page per route            |
| `npm run preview`          | Serve the production build                                       |
| `npm run preview:pages`    | Serve the production build the way GitHub Pages does (real 404s) |
| `npm run lint`             | ESLint                                                           |
| `npm run format`           | Prettier, writing changes (`format:check` only reports)          |
| `npm run build:brand`      | Regenerate every brand image from `brand/source/`                |
| `npm run build:wallpapers` | Regenerate the downloads on the wallpapers page                  |
| `npm run build:pinochle`   | Regenerate the Pinochle screenshots and art from the app repo    |

## Where things are

- `src/app/_lib/content.ts` holds every fact and string the site states: the studio, the games, the press kit, the policy dates.
- `src/app/_lib/seo.ts` holds each route's search title and description.
- `src/index.css` holds the design tokens: the four brand colors and the tones built from them, the fonts, and the motion.
- `brand/source/` holds the source art. Everything under `public/img/`, the icons, `og.jpg`, `public/press/` and `public/wallpapers/` is generated from it.
- `src/app/games/pinochle/` holds the Pinochle pages, with their own components (`_components/`) and copy, routes and search metadata (`_lib/`). Their media is in `public/media/pinochle/`.

## Add a game

1. Add an entry to `GAMES` in `src/app/_lib/content.ts`. That gives the game its card on the home page and on `/games`. A store link marked `live: false` is recorded but not shown, so a listing can be added before it opens.
2. Build its pages in `src/app/games/<slug>/`, the way `games/pinochle/` is laid out: a `layout.tsx` for the game's own navigation, a `page.tsx` per route, and its media in `public/media/<slug>/`.
3. Export the pages' titles and descriptions from the game's `_lib/seo.ts` and spread them into `PAGES` in `src/app/_lib/seo.ts`. That is what gives each route a static HTML file and a sitemap entry.

## Pinochle pages

The Pinochle pages were moved here from the game's own site (the `feat/v2.0` branch of the `pinochle` repo) and restyled to the Jinxwood theme. The store listings point at these URLs for support, privacy and terms, so those three pages have to stay reachable, and their text is the published text: bump `PRIVACY.updated` or `TERMS.updated` in `games/pinochle/_lib/content.ts` when it changes.

Everything Android on these pages (the Google Play badge, the Android screenshots and FAQs, the privacy wording) waits on `PLAY.live` in that file.

Screenshots, Game Center art and the app icon are generated from the app repo (`pinochle-app`, expected beside this one) into `public/media/pinochle/img/` and committed:

```bash
PINOCHLE_DIR=/path/to/pinochle-app npm run build:pinochle
```

Screenshots are resized in 16 bits, dithered back to 8 bits with the game's own noise and saved as near-lossless WebP at 1200 px (about 150 to 500 KB each). The felt is a shallow gradient the game dithers so it does not band into rings, and both an 8-bit resize and lossy WebP would undo that.

The gameplay clip on the game's home page, `public/media/pinochle/video/pinochle-2.1-preview.mp4` (about 20 MB, loaded only on play), is the 2.1 press clip (`Docs/press/pinochle-2.1-deal-and-meld.mp4` in the app repo, copied as it is), and `pinochle-2.1-preview-play.mp4` is the same clip with an end card that adds Google Play, played once `PLAY.live` is on. Its poster is the finished opening card (frame 110, at 3.667 s). Neither is produced by `build:pinochle`. The 2.0 clip, `pinochle-2.0-preview.mp4`, stays published although no page plays it: the App Store featuring nomination links it, so it must keep matching the app repo's `Docs/press/pinochle-2.0-deal-and-meld.mp4`. The app repo's `Docs/PressKit.md` describes how the clip is recorded and encoded; `scripts/pinochle-press-video/title-cards.py` renders its opening and closing cards.

The narrated video on the How to Play page, `pinochle-how-to-play.mp4` in the same folder (about 16 MB, loaded only on play), is the how-to-play video from the YouTube channel, encoded smaller for the web. Its poster is the video's opening card (the frame at 3 seconds, at 1280 px) and `pinochle-how-to-play.en.vtt` holds its captions, timed to the narration. The full-size master is kept outside the repo with the other videos. To make the web copy from it:

```bash
ffmpeg -i 2-pinochle-how-to-play.mp4 -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart pinochle-how-to-play.mp4
```

The site serves its own copy instead of embedding YouTube because the privacy policy promises that loading a page contacts no third party. The press page links to the videos on YouTube.

## Brand video

The brand video, Jinx in the Twilight Forest, plays on the home page and is offered on the press page. Its master is `brand/masters/jinx-in-the-twilight-forest.mp4` (1920 × 1080, 15 seconds, 7.6 MB). The site serves two smaller copies from `public/video/`, loaded only on play: `jinx-in-the-twilight-forest-1080.mp4` (about 3.6 MB, also the press download) and `jinx-in-the-twilight-forest-720.mp4` (about 1.9 MB), which screens up to 48rem wide get instead. Its two posters are the last frame (`-poster.webp`, for the home page) and the frame at 3 seconds (`-walking.webp`, for the press page), both at 1280 px. To make them again from the master, from the repo root (then delete the two PNGs):

```bash
ffmpeg -i brand/masters/jinx-in-the-twilight-forest.mp4 -vf scale=-2:1080 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -profile:v high -c:a aac -b:a 96k -movflags +faststart public/video/jinx-in-the-twilight-forest-1080.mp4
```

```bash
ffmpeg -i brand/masters/jinx-in-the-twilight-forest.mp4 -vf scale=-2:720 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -profile:v high -c:a aac -b:a 96k -movflags +faststart public/video/jinx-in-the-twilight-forest-720.mp4
```

```bash
ffmpeg -sseof -0.1 -i brand/masters/jinx-in-the-twilight-forest.mp4 -frames:v 1 last.png
```

```bash
ffmpeg -ss 3 -i brand/masters/jinx-in-the-twilight-forest.mp4 -frames:v 1 walking.png
```

```bash
node -e 'const sharp = require("sharp"); sharp("last.png").resize(1280).webp({ quality: 82 }).toFile("public/video/jinx-in-the-twilight-forest-poster.webp"); sharp("walking.png").resize(1280).webp({ quality: 82 }).toFile("public/video/jinx-in-the-twilight-forest-walking.webp")'
```

## Brand images

The emblem and the wordmark are each their own drawing on a transparent background, the wordmark drawn for dark backgrounds; where the lettering sits beside the emblem comes from a drawing of the whole logo. `scripts/build-brand.mjs` puts the logo together for dark backgrounds and for light (the light lettering is the dark lettering with its letters turned to ink; its eyes, branch and leaves stay as drawn), and then makes the hero sizes, the icons, the profile pictures, the link-preview image and the press downloads. It also writes each part with nothing enlarged to `brand/masters/`, as masters for other artwork. Its output is committed; run it only when the art changes:

```bash
npm run build:brand -- --preview
```

`--preview` also writes `brand/preview.png`, each cut-out shown over four backgrounds. Look at it for fringes around the edges, and look at the hero's sky for banding, before committing.

The downloads on the wallpapers page are made from the emblem master, the press logos, the forest art and the picture of Jinx in the Twilight Forest by `scripts/build-wallpapers.mjs`, so run `npm run build:wallpapers` after `build:brand` when either changes. It writes each wallpaper to `public/wallpapers/` and a small picture of it to `public/img/wallpapers/`; `WALLPAPERS` in `content.ts` lists them for the page. The note at the top of the script explains how the iPhone Duo image is laid out for its three views.

To replace the emblem, put the new drawing in `brand/source/` as `emblem.png`, on a transparent background. It goes into the logo over the box the logo drawing's own emblem covers (with 8 pixels to spare all round), so a drawing framed the same way drops straight in; the script stops if it is not. To replace the lettering, put the new drawing of the wordmark there as `wordmark.png`, for dark backgrounds, on a transparent background. Each letter should be a shape of its own, apart from the eyes and the branch, so the light version can turn it to ink whole. The wordmark and logo files are sized to fit it, and the trademark symbol is placed against its "d". The wallpaper script's measurements of the press files follow. When vector logos exist, they can replace the cut-out step altogether.

Two things to keep true:

- Moss green (`#3E7C59`) is too dark for text on the night background. Use `moss-light` for green text.
- Button text on ember is always night, never parchment.

## Accessibility

The site is built to WCAG 2.2 level AA. The rules that are easy to break:

- **Text contrast.** Small text needs 4.5:1 and large text 3:1. The color tokens in `src/index.css` note which pairs pass: ember and parchment on the night tones do, moss as text does not, and nothing light goes on ember. `night-edge` is the outline color for form fields; `night-line` is too faint for that.
- **Words over the hero art.** Each scrim behind the hero's words is tied to where the words are, not to a share of the screen, so the contrast holds at every window shape. Check a short phone and a square window after changing the hero.
- **Motion.** Anything that moves by itself for more than five seconds needs a way to stop it. The fireflies have the pause button in the hero; Jinx's eyes on the games and not-found pages blink twice and stop. The loading screen in `index.html` blinks and pulses for as long as it shows, but it only appears when a load takes over half a second and nothing else is on screen beside it. All of it is off under reduced motion.
- **Bars that stick.** The header and a game's navigation are nearly opaque so text on them keeps its contrast over whatever scrolls underneath, and `scroll-padding` in `src/index.css` keeps focused elements clear of them and of the phone download bar.
- **Narrow screens.** Nothing but a data table scrolls sideways at 320px wide, which is also what a desktop window zoomed to 400% gets.
- **Names.** A link or button with its own `aria-label` starts with the words shown on it. A link that opens a new tab says so.
- **Page changes.** `RouteAnnouncer` in `src/app/layout.tsx` reads out the new page's title and moves focus to the main content when a link changes the page without a reload.

## Search and link previews

GitHub Pages serves a file or a 404, so a single-page app's routes would all answer 404 to a crawler. `scripts/build-routes.mjs` runs at the end of `npm run build` and writes a real `index.html` for every route in `PAGES`, each with its own title, description, canonical URL and link-preview tags, plus `sitemap.xml` and `robots.txt`.

The site is open to search: `INDEXABLE` in `src/app/_lib/seo.ts` is `true`, so pages carry `index, follow` and a sitemap is published. Setting it to `false` holds the site out of search again: every page then carries `noindex` and the sitemap is left out. `robots.txt` allows crawling in both states on purpose, because a crawler that is blocked from a page never sees its `noindex`.

## Privacy page

The privacy page says the site loads nothing from third parties. That is why the fonts and the Pinochle clip are self-hosted. Adding analytics, an embed, or a hosted font means changing that page too, and bumping `PRIVACY.updated`. The Pinochle support form sends nothing to the site: it composes an email in the visitor's own mail app.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which checks formatting, lints, builds, and publishes `dist` to GitHub Pages.

One-time setup:

1. In the repository's Pages settings, set the source to GitHub Actions and the custom domain to `jinxwood.com`. Set the domain straight away: without it the site is published under a subpath, where its root-relative URLs break.
2. At the domain's DNS host, point the apex at GitHub Pages with `A` records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153` (and the matching `AAAA` records from GitHub's documentation), and add a `CNAME` for `www` to `evolonix.github.io`.
3. Once the certificate is issued, turn on Enforce HTTPS.
