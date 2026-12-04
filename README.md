# ÉLIXIR — luxury perfume campaign site

Next.js (App Router) · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Three.js / React Three Fiber

## Run

Requires Node.js 20.9 or newer.

    npm install
    npm run dev          # http://localhost:3000

    npm run build && npm start     # production

## Host on GitHub Pages

1. Create an empty repository on github.com (public, unless your plan allows Pages for private ones).
2. In this folder (the one containing `package.json`):

       git init
       git add .
       git commit -m "ÉLIXIR website"
       git branch -M main
       git remote add origin https://github.com/YOUR-NAME/YOUR-REPO.git
       git push -u origin main

3. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and run "Deploy to GitHub Pages" (or re-run it if the first run failed before step 3).

The site appears at `https://YOUR-NAME.github.io/YOUR-REPO/`. Every push to `main` redeploys it.
Upload with git or GitHub Desktop: dragging files into the browser can skip the hidden `.github` folder.

## Structure

| Path | Contents |
| --- | --- |
| `src/app` | Home, `/privacy`, `/terms`, global theme |
| `src/components` | One component per section, plus navbar, store (bag and product dialog), 3D viewer |
| `src/lib/images.ts` | Central image registry (swap pictures here) |
| `src/lib/products.ts` | Fragrance copy, notes, navigation |
| `src/lib/useReveals.ts` | Shared scroll animations (`data-reveal`, `data-zoom`, `data-parallax`) |
| `public/models` | GLB bottles used by "Rotate in 3D" |
| `render` | Blender (bpy) scripts that generated all imagery |

Brand colors are in `src/app/globals.css`: `ink`, `burgundy`, `wine`, `gold`, `ivory`.

## Before launch

- **Newsletter:** validates the address but does not send it anywhere. Connect a provider in `Footer.tsx`.
- **Bag:** kept in memory only. No prices or checkout.
- **Social links:** point to platform home pages. Add real profile URLs in `Footer.tsx`.
- **Privacy and Terms:** sample text; needs legal review.
- **Brand name:** the Essence manifesto reads "Aura", as supplied; the rest of the site says "ÉLIXIR". Edit `ManifestoSection.tsx` if needed.
- **Images:** original 3D renders, not photographs.

## Re-rendering imagery (optional)

Needs Python 3.11 with `pip install "bpy<5.1" numpy pillow`.

    python render/scenes.py          # all scenes, or name some: python render/scenes.py noir rouge
    python render/convert.py         # writes into src/assets/images
    python render/export_glb.py      # 3D bottles

The label font is Cormorant Garamond (SIL Open Font License).
