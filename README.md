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
- `lib/projects.ts`: projects, newest first. Photos in `public/projects/<slug>/`, where `1.jpg` is the cover.

## Before launch

- [ ] Real phone and WhatsApp numbers in `lib/site.ts` (currently placeholders)
- [ ] Main cover photo for each project (`public/projects/<slug>/1.jpg`)
- [ ] Certificate details on the About page
- [ ] Social media links in `lib/site.ts`
- [ ] Legal review of the privacy policy and terms
- [ ] Confirm usage rights for the banner images in `public/banners/`
- [ ] Set `NEXT_PUBLIC_FORM_ENDPOINT` in Vercel (see `.env.example`)

## Banners

One banner per page in `public/banners/`: `home`, `about`, `services`, `projects`, `contact`, and `general` for privacy, terms and 404. Pass a different one to `PageHero` with the `image` prop.

## Brand

Navy `#08335D`, steel grey `#ACB7C8`, slate grey `#99A7BD` (tokens in `app/globals.css`). Font: DM Sans. Arabic fallback: IBM Plex Sans Arabic.

## Animations

`components/Animations.tsx` runs on every route change. Add these attributes to any element:

- `data-reveal`: fades and rises into view
- `ScrubText` component: words darken as the heading scrolls past
- `data-parallax`: slight parallax on images
- Respects the visitor's reduced-motion setting.
