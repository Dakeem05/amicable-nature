# Photos & videos to add

Each slot shows a dashed gold box with its label on the live page until you fill it.

**How to fill a slot**
1. Put the file in `public/media/` (e.g. `public/media/video1.mp4`)
2. In `src/config.js` → `MEDIA`, set its `src` (e.g. `src: '/media/video1.mp4'`)
3. Commit and push. Vercel redeploys.

| Slot | Where on the page | Shape | What goes there |
|---|---|---|---|
| **Product photo** | Hero, top right | Cut-out PNG | Already done (`public/product.png`) |
| **VIDEO 1** | "Introducing Happy Family Man Power" section, above the 6 benefit cards | 16:9, loops muted | 10–20s bedroom teaser: couple close and playful, clothed or under sheets. No nudity. |
| **PICTURE 1** | "Man to man" problem section, under "She won't say it…" | 4:3 | Man on the edge of the bed, frustrated; partner turned away behind him |
| **PICTURE 2** | Under the 6 benefit cards (left) | 4:5 portrait | Strong shirtless man, moody light, confident |
| **PICTURE 3** | Under the 6 benefit cards (right) | 4:5 portrait | Couple laughing in bed under the sheets, morning light |
| **VIDEO 2** | New "See it for yourself" section, before the comparison table | 9:16 vertical | Client presenting the product, or a real customer talking (with permission) |
| **PICTURE 4** | Final "She deserves the full man" section, banner | 21:9 wide | Couple embracing in a dark, warm-lit bedroom, faces close |

**File tips**
- Videos: MP4 (H.264), under ~8 MB each, no sound needed (they autoplay muted)
- Photos: JPG or WebP, about 1600px on the long side
- Use photos you have the rights to (licensed stock or the client's own). Free sources such as Pexels and Unsplash have couple and fitness shots that fit.
