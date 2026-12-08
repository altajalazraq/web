# TAGCO website

Website for Al Taj Al Azraq General Contracting Co. (TAGCO), Riyadh. www.altajazraq.com

Next.js (App Router) + Tailwind CSS v4 + GSAP. Every page is generated as static HTML.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Pages

| Route | File |
| --- | --- |
| Home (full-screen hero) | `app/page.tsx` |
| About | `app/about/page.tsx` |
| Services | `app/services/page.tsx` |
| Projects, list with sector filter | `app/projects/page.tsx` |
| Project detail | `app/projects/[slug]/page.tsx` |
| Contact (form + WhatsApp + map) | `app/contact/page.tsx` |
| Privacy policy, Terms | `app/privacy`, `app/terms` |
| 404 | `app/not-found.tsx` |

## Content

All company content lives in `lib/`, so it can move to Sanity later without touching the layouts:

- `lib/site.ts`: name, contact details, address, CR, WhatsApp number, navigation
- `lib/services.ts`: six service lines and sectors
- `lib/projects.ts`: projects. **All current entries are samples** (`sample: true`) and show a "Sample" badge.

## Before launch

- [ ] Real phone and WhatsApp numbers in `lib/site.ts` (currently placeholders)
- [ ] Real projects and photos in `lib/projects.ts`; replace `PhotoPlaceholder` with images
- [ ] Certificate details on the About page
- [ ] Social media links in `lib/site.ts`
- [ ] Legal review of the privacy policy and terms
- [ ] Confirm usage rights for `public/hero.jpg`, or swap in a TAGCO project photo
- [ ] Set `NEXT_PUBLIC_FORM_ENDPOINT` in Vercel (see `.env.example`)

## Brand

Navy `#08335D`, steel grey `#ACB7C8`, slate grey `#99A7BD` (tokens in `app/globals.css`). Font: DM Sans. Arabic fallback: IBM Plex Sans Arabic.

## Animations

`components/Animations.tsx` runs on every route change. Add these attributes to any element:

- `data-reveal`: fades and rises into view
- `ScrubText` component: words darken as the heading scrolls past
- `data-parallax`: slight parallax on images
- Respects the visitor's reduced-motion setting.
