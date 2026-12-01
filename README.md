# Jaymin Patel — portfolio

A one-page portfolio for Jaymin Patel, built with Next.js and ready to deploy on Vercel. The layout follows a light bento page: browser frame, headline, expertise, selected work, process, project archive, services, and contact.

Content comes from the resume. Job titles, employers, a reading list, and a music playlist were not on it, so those cards use real expertise and projects instead.

## Run it locally

```bash
cd ~/jaymin-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this folder to a Git repository of its own (not the musicians-league repo).
2. In Vercel, import that repository. Framework preset: Next.js. No environment variables are required.
3. Or, from this folder, run `npx vercel` and follow the prompts.

The address bar in the page chrome says `jayminpatel.tech`. That string is only a label. Change `siteLabel` in `lib/content.ts`, then attach the real domain in the Vercel project settings.

To set the canonical URL used for link previews, add `NEXT_PUBLIC_SITE_URL` in Vercel, for example `https://jayminpatel.tech`.

## Swap in a photo

The photo beside the name is `public/portrait.jpg`, cropped to the face so it still reads at headline size. Replace that file to update it, and keep the same rounded-square size so the headline still lines up.

## Edit the copy

- Profile, projects, services, and tools: `lib/content.ts`
- Layout and interactions: `components/portfolio.tsx`
- Illustrations (map, book, project posters): `components/visuals.tsx`
