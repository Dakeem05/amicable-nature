# Amicable Nature: Man Power sales page

Static React + Vite landing page. No backend. Orders go to WhatsApp, and (optionally) get logged to a Google Form.

## Run locally

```bash
npm install
npm run dev
```

## Edit before going live

Everything lives in **`src/config.js`**:

- `WHATSAPP_NUMBER`: client's number, digits only, e.g. `2348031234567`
- `PACKAGES`: bottle counts and prices
- `GOOGLE_FORM`: optional order logging (step-by-step instructions are in the file)
- `REVIEWS` / `REVIEW_SCREENSHOTS`: real customer feedback only; the section stays hidden until you add some

Product photo: replace `public/product.png` (a cut-out PNG with a transparent background looks best).

Photos and videos: see `MEDIA.md` for each labelled slot. Put files in `public/media/` and set their paths in `src/config.js` → `MEDIA`.
Footer disclaimer is in `src/App.jsx`. Update it if the product has a NAFDAC number.

## Deploy to Vercel

1. Push this folder to a GitHub repo
2. On vercel.com → **Add New Project** → import the repo
3. Framework preset: **Vite** (auto-detected). Build: `npm run build`, output: `dist`
4. Deploy

Or from the terminal: `npm i -g vercel && vercel`.
