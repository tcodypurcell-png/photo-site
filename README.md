# photo-site

Portfolio site for **Cody Purcell, Photographer & Filmmaker**. Built with Next.js (static export), Tailwind CSS and GSAP ScrollTrigger.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install      # first time only
npm run dev      # open http://localhost:3000
```

`npm run build` creates the finished site in `out/`. Netlify runs that for you on every push.

## Adding photos

1. Copy the full-size JPG (or PNG/WebP/TIFF) into `public/media/photos/`.
2. Add an entry to the `photos` list in `content/media.json`:

```json
{
  "id": "beach-portrait",
  "title": "Golden hour on the pier",
  "category": "Portraits",
  "caption": "Shot on a 85mm at f/1.8.",
  "alt": "A woman in a white dress laughing on a wooden pier at sunset",
  "file": "photos/beach-portrait.jpg",
  "featured": true
}
```

- `id`: any unique name.
- `category`: must match one of the names in `categories` at the top of the file. Add new categories there.
- `alt`: describe the photo for people using screen readers. Don't skip it.
- `featured: true` puts the photo in the Home page scroll story. Featured photos are used in file order: the 1st is the hero, the 2nd is the zoom reveal, the 3rd–5th crossfade, and the rest form the sideways film strip. Aim for 8–12 featured photos.

Resized AVIF/WebP versions are generated automatically when you run `npm run dev` or `npm run build`. You don't need to export multiple sizes yourself. Your originals are never published, only the resized copies (max 2400px wide).

## Adding videos

Add an entry to the `videos` list in `content/media.json`:

```json
{
  "id": "smith-wedding",
  "title": "Smith Wedding Film",
  "category": "Events",
  "caption": "A four-minute highlight film.",
  "src": "https://vimeo.com/123456789",
  "poster": "videos/smith-wedding-poster.jpg",
  "duration": "4:12"
}
```

- `src` can be a **YouTube or Vimeo link** (best for anything long or high-res) or a **file** in `public/media/videos/` (fine for short clips; GitHub rejects files over 100 MB). Export local files as H.264 MP4.
- `poster`: a JPG thumbnail in `public/media/videos/`. A frame grab from the video works well.

**Hero video (optional):** to open the Home page with a looping video instead of a photo, add a short muted clip (10–20 s, under ~10 MB) and its poster to `public/media/videos/`, then set `heroVideo` in `src/lib/site.ts`.

## Changing text, colors and links

| What | Where |
|---|---|
| Name, tagline, email, Instagram, site URL | `src/lib/site.ts` |
| Bio | `src/app/about/page.tsx` |
| Colors (background, text, accent) | top of `src/styles/globals.css` |
| Home page headlines | `src/app/page.tsx` |

## Removing the placeholders

Delete `public/media/photos/placeholder-*.jpg` and `public/media/videos/placeholder-*`, and remove their entries from `content/media.json`. (`npm run placeholders` recreates them if you ever want them back.)

## Deploying for free on Netlify

One-time setup (about 5 minutes):

1. Sign up at [netlify.com](https://www.netlify.com) using your GitHub account.
2. Click **Add new project → Import an existing project → GitHub**, and pick **photo-site**.
3. Netlify reads `netlify.toml` from this repo, so the build settings fill in automatically (build command `npm run build`, publish directory `out`). Click **Deploy**.
4. When it finishes you get an address like `random-name-123.netlify.app`. Rename it under **Project configuration → Change project name** (e.g. `cody-purcell`).
5. Put that address in `url` in `src/lib/site.ts` and push. That makes link previews and the sitemap correct.

After that, **every push to `main` redeploys the site automatically** in a minute or two.

**Custom domain (optional):** buy a domain anywhere (Netlify, Cloudflare, Namecheap…), then in Netlify go to **Domain management → Add a domain** and follow the DNS steps. HTTPS is set up for you. Update `url` in `src/lib/site.ts` afterwards.
