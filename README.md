# BAMBU MAKING — Website

The official marketing website for **BAMBU MAKING**, a bamboo & pinewood
construction business based in Varthur, Bangalore. We design and hand-build
cottages, duplex houses, tree houses, elevated homes and A-shape duplexes from
engineered bamboo board and warm pinewood.

![BAMBU](public/bambu-logo.jpg)

## ✨ Highlights

- **Modern eco-premium theme** built around the BAMBU brand palette
  (bamboo green · bamboo-stalk brown · natural cream).
- **Framer Motion** throughout — parallax hero, scroll reveals, a scroll
  progress bar, hover micro-interactions and an animated marquee.
- **Fully self-contained** — every visual is a custom SVG illustration or a
  brand asset, so the site renders perfectly with no external image
  dependencies.
- **Real brochure content** — the featured project showcases the actual
  15′×15′ reception cottage floor plan (designed by Ar. Anil Kumar).
- **Responsive & accessible** — looks great from 390px mobile to wide desktop.

## 🧱 Tech Stack

| Purpose        | Choice                          |
| -------------- | ------------------------------- |
| Framework      | React 18 + TypeScript           |
| Build tool     | Vite 5                          |
| Styling        | Tailwind CSS 3 (custom theme)   |
| Animation      | Framer Motion 11                |
| Icons          | lucide-react                    |
| Fonts          | Fraunces (display) · Plus Jakarta Sans (body) |

## 🗂️ Structure

```
src/
├─ App.tsx                 # Page composition + scroll progress bar
├─ index.css               # Tailwind layers + brand component classes
├─ data/site.ts            # ALL site copy & content (edit here)
└─ components/
   ├─ Navbar.tsx           # Sticky nav with mobile menu
   ├─ Hero.tsx             # Parallax hero + stats
   ├─ Marquee.tsx          # Scrolling keyword strip
   ├─ About.tsx            # Story of the business
   ├─ Structures.tsx       # The 5 build types
   ├─ Materials.tsx        # Bamboo board & pinewood
   ├─ Features.tsx         # Why bamboo (6 features)
   ├─ Process.tsx          # 4-step build process
   ├─ FeaturedProject.tsx  # 15×15 reception cottage (real brochure)
   ├─ Testimonials.tsx     # Customer quotes
   ├─ Contact.tsx          # Enquiry form with success state
   ├─ Footer.tsx
   ├─ Reveal.tsx           # Reusable scroll-into-view wrapper
   └─ art/Illustrations.tsx# Custom branded SVG scenes
```

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check + production build → dist/
npm run build

# preview the production build
npm run preview
```

## ✏️ Editing Content

Almost all text — brand details, structures, materials, features, process,
testimonials and contact info — lives in **`src/data/site.ts`**. Update the
phone number, email and pricing there and it flows through the whole site.

The brand logo and the brochure imagery live in **`public/`**
(`bambu-logo.jpg`, `floorplan.jpg`, `roof-tiles.jpg`).

---

Built with 🎋 for BAMBU MAKING · Varthur, Bangalore.
