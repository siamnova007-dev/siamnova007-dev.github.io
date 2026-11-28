# Portfolio website

A one-page personal site: HR & Compliance · Video Editor · Content Creator.
No framework and no build step. Edit one file, upload the folder, done.

## Files

| File | What it is |
|---|---|
| `content.js` | **Everything the site says.** The only file you normally edit. |
| `index.html` | Page frame, page title and the description Google shows. |
| `styles.css` | Colours, fonts, layout. |
| `main.js` | Builds the page from `content.js`. No need to touch. |
| `lib.js` | Small helpers (YouTube links, WhatsApp link). No need to touch. |
| `assets/` | Your photo, CV, share image, icon, logos. |
| `tests/` | Checks for `lib.js` (`node --test tests/`). |
| `docs/` | Design notes and build plan. |

## 1. Put in your real files

Copy these into `assets/` (same names):

- `photo.jpg` — portrait, about 800×1000 px. Then in `content.js` set `photo: "assets/photo.jpg"`.
- `cv.pdf` — your CV. **The "Download CV" button points here; without it the button gives a "not found" page.**
- `og.jpg` — 1200×630 image shown when the link is shared on WhatsApp, Facebook or LinkedIn.
- Logos (optional): put them in `assets/logos/` and add `logo: "assets/logos/name.png"` to that brand.

## 2. Edit `content.js`

Open it in any text editor (Notepad works; VS Code is nicer). Keep the quotes and commas.

**Add a video** (paste any YouTube link or just the ID):

```js
samples: [
  { video: "https://youtu.be/XXXXXXXXXXX", title: "Travel vlog edit" },
  // add more lines like the one above
],
```

Creator videos also need `kind: "explainer"` or `kind: "vlog"`.

**Add a job** (newest first):

```js
jobs: [
  { role: "HR Manager", company: "New Company", start: "2026", end: "Present", note: "One line about what you do." },
  ...
],
```

**Hide a part:** make its list empty, e.g. `certifications: []`.

WhatsApp number **must include the country code** (`+880 1712-345678` works; `01712-345678` does not). Spaces and dashes are fine.

Also in `index.html` change: your name in the `<title>` and `og:title` lines, the `description` lines, and the email in the `<noscript>` line.

**Link preview image:** after you have your domain, change `og:image` in `index.html` to the full address, e.g. `https://yourname.com/assets/og.jpg`. WhatsApp, Facebook and LinkedIn ignore a short path like `assets/og.jpg`.

**Page shows a yellow warning box?** Your last edit to `content.js` has a typo (usually a missing comma or quote). Undo it and try again.

## 3. Preview on your computer

In this folder run:

```
npx serve .
```

Then open the address it prints (usually http://localhost:3000). Opening `index.html` by double-click also works.

## 4. Put it online (free) with your own domain

1. Create a free account at netlify.com.
2. **Sites → Add new site → Deploy manually**, then drag this whole folder onto the page. You get a link like `your-name.netlify.app`.
3. Buy a domain (e.g. Namecheap, Cloudflare, Porkbun: about $10/year).
4. In Netlify: **Domain management → Add a domain**, type your domain, and follow the DNS steps it shows. HTTPS turns on by itself.
5. To update later: edit files, then drag the folder onto **Deploys** again.
