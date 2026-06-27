# معرض أحمد الصبحي للسيارات — Ahmed Al-Subhi Cars

Bilingual (Arabic + English) car dealership website for Ahmed Al-Subhi Cars, Muscat, Oman.

Built with **Next.js 15** (App Router) · **TypeScript** · **Tailwind CSS** · Custom i18n (Arabic default, RTL)

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev
# → http://localhost:3000

# 3. Build for production
npm run build && npm start
```

---

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (i18n provider, header, footer)
│   ├── page.tsx            # Home page
│   ├── inventory/page.tsx  # All cars with filters
│   ├── cars/[id]/          # Car detail page
│   ├── sell/page.tsx       # Sell your car form
│   ├── about/page.tsx      # About page
│   └── contact/page.tsx    # Contact + map
├── components/
│   ├── layout/             # Header, Footer
│   ├── ui/                 # CarCard, WhatsAppButton, LanguageToggle
│   ├── home/               # Hero, LatestCars, TrustSection, SellBand
│   ├── inventory/          # FilterBar
│   └── car/                # CarGallery (with lightbox), SimilarCars
├── data/
│   └── cars.ts             # ⚠️ PLACEHOLDER inventory — edit this file
├── lib/
│   ├── i18n/               # context.tsx, ar.ts, en.ts
│   └── whatsapp.ts         # WhatsApp link helpers
└── types/
    └── car.ts              # Car TypeScript type
```

---

## How to Add or Edit a Car

Open `src/data/cars.ts` and add an entry to the `cars` array:

```ts
{
  id: 'toyota-camry-2023',        // URL slug — must be unique
  make: 'Toyota',
  model: 'Camry',
  year: 2023,
  price: 6500,                    // in OMR
  negotiable: true,
  mileage: 18000,
  mileageUnit: 'km',              // 'km' | 'mi'
  spec: 'gulf',                   // 'gulf' | 'oman_agency' | 'imported'
  transmission: 'automatic',
  fuel: 'petrol',
  exteriorColor: 'White',
  exteriorColorAr: 'أبيض',
  interiorColor: 'Beige',
  interiorColorAr: 'بيج',
  bodyType: 'sedan',
  engine: 'I4 2.5L',
  condition: 'used',
  status: 'available',            // 'available' | 'sold'
  features: ['Rear Camera', 'Cruise Control'],
  featuresAr: ['كاميرا خلفية', 'مثبت سرعة'],
  descriptionAr: 'وصف عربي...',
  descriptionEn: 'English description...',
  images: ['/cars/camry-2023/1.jpg', '/cars/camry-2023/2.jpg'],
  featured: true,                 // shows on home page
  dateAdded: '2024-12-20',
},
```

**For real photos:** place images in `public/cars/<car-id>/` and reference them as `/cars/<car-id>/1.jpg`.

---

## Owner Checklist — Real Content Required

| Item | Where to update |
|------|----------------|
| ⚠️ Car listings & prices | `src/data/cars.ts` |
| ⚠️ Car photos | `public/cars/` (replace picsum.photos URLs) |
| ⚠️ Business hours | `src/lib/i18n/ar.ts` → `contact.hoursValue` & `en.ts` |
| ⚠️ Exact map pin | `src/app/contact/page.tsx` → `MAP_SRC` iframe URL |
| ⚠️ Brand colors | `tailwind.config.ts` → `accent` color values |
| ⚠️ Logo image | Replace the letter "أ" in `Header.tsx` with a real logo |

---

## Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or connect your GitHub repo at vercel.com and push to deploy automatically
```

Vercel will auto-detect Next.js and configure the build. No extra settings needed.

---

## Language & RTL

- Arabic is the **default** language with `dir="rtl"`.
- Visitors can toggle to English using the button in the header.
- Language preference is saved in `localStorage`.
- All translations live in `src/lib/i18n/ar.ts` and `src/lib/i18n/en.ts`.

---

## WhatsApp Integration

All WhatsApp links are handled in `src/lib/whatsapp.ts`.
- Car detail pages generate a pre-filled Arabic/English message referencing the specific car.
- The sell-your-car form composes a WhatsApp message from the form fields — no backend needed.
- The floating button and all CTAs use the same helpers.

To change the WhatsApp number, update `WHATSAPP_NUMBER` in `src/lib/whatsapp.ts`.
