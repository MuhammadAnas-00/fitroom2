# Fitroom Virtual Try-On Kiosk

A frontend-only Next.js kiosk app for branded virtual try-on experiences.

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000?kiosk=nike](http://localhost:3000?kiosk=nike)

Supported kiosk values: `nike`, `adidas`, `zara`

## Project Structure

```
app/
  page.tsx          # Main flow & step navigation
  layout.tsx
  globals.css
components/
  PhotoSelector.tsx
  ProductCatalog.tsx
  GenerationLoader.tsx
  ResultView.tsx
data/
  brands.ts         # Brand configuration
  products.ts       # Product catalog data
public/
  products/         # Product images
  sample-user.svg   # Sample photo for demo
```

## Future AI Integration

Connect the image generation API in `components/GenerationLoader.tsx` — replace the `setTimeout` simulation with an actual API call, then pass the returned image URL to `ResultView.tsx` for the "After" panel.
