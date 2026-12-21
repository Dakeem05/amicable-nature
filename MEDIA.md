# Photos, videos & carousels

Each empty slot shows a dashed gold box with its label on the live page.

## How to fill
1. Put files in `public/media/`
2. In `src/config.js`:
   - Single slots → `MEDIA.picture1.src = '/media/your-file.jpg'`
   - Videos → `MEDIA.video1.src = '/media/your-file.mp4'`
   - Carousels → `CAROUSELS.carousel1.images = ['/media/a.jpg', '/media/b.jpg', ...]` (any number; autoplays once filled)
3. Commit and push. Vercel redeploys.

## Slots, top to bottom

| Slot | Where | Shape |
|---|---|---|
| Product photo | Hero | Cut-out PNG (`public/product.png`) |
| **CAROUSEL 1** | Right after the gold "STAMINA · DRIVE" band | 4:5 slides |
| **PICTURE 1** | Problem section, under "She won't say it…" | 4:3 |
| **VIDEO 1** | Under "Introducing Happy Family Man Power" | 16:9 |
| **PICTURE 2 + 3** | Side by side under the 6 benefit cards | 4:5 each |
| **CAROUSEL 2** | After the 1-2-3-4 steps | 1:1 slides |
| **VIDEO 2** | "See it for yourself" section | 9:16 vertical |
| **PICTURE 5** | Between comparison table and pricing | 16:9 |
| **CAROUSEL 3** | After the order form | 3:4 slides |
| **PICTURE 6** | After the FAQ | 4:3 |
| **PICTURE 4** | Banner above "She deserves the full man" | 21:9 (4:3 on phones) |

## Tips
- Photos: JPG/WebP, ~1600px long side. Videos: MP4 (H.264), under ~8 MB, autoplay muted.
- An unused slot can be removed by deleting its `<Media … />` or `<Carousel … />` line in `src/App.jsx`.
