# Lucky Food Court — Website

Online ordering website for **Lucky Food Court, Tuni** (opposite Raja Grounds, S. Annavaram Road).
Built with React, Three.js (3D hero), GSAP (scroll animations), and Framer Motion (UI transitions), bundled with Vite.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the production build
```

## What's on the page

| Section | What it does |
| --- | --- |
| Loader | Line-drawn handi with a lid pop and a curtain reveal |
| Hero | Real-time 3D copper biryani handi (Three.js): the lid lifts, steam rises and spices orbit. Drag to spin it; it rotates as you scroll |
| Menu | 77 real dishes with categories, a veg/egg/non-veg filter and search. Cards tilt in 3D, show steam on hover, and fly into the cart when added |
| Signatures | Scroll-pinned 3D ring carousel of 8 chef's signature dishes |
| The Art of Dum | Horizontal scroll story in 4 steps with stat counters |
| Reviews / Visit | Real magicpin reviews, ordering channels, live open/closed status, map |
| Cart | Persistent cart and checkout. **Send order** opens WhatsApp with the full order pre-filled |

## Editing content

- **Phone, WhatsApp number, hours, links, packaging fee:** `src/data/site.js`
  - `whatsapp` is the number that receives orders (digits only with country code, e.g. `919393093863`).
- **Menu items and prices:** `src/data/menu.js`
  - Each item has a `lh3` photo id (from the magicpin listing) or a `photo` key that reuses another dish's photo.
  - After adding items with new `lh3` ids, run `npm run images` to download photos into `public/menu/`.
  - To use your own photo, drop `public/menu/<item-id>.webp` in place and remove `lh3`.
- **Signature carousel dishes:** `SIGNATURE_IDS` in `src/data/menu.js`.

## Deploy

`npm run build` creates a static site in `dist/`. Upload it to any static host, such as Netlify, Vercel, Cloudflare Pages or cPanel hosting.

---

Designed & Developed by [Kaushik AI Labs](https://www.kaushikailabs.com)
