# Priyadarshan Portfolio

Production-ready portfolio website for Priyadarshan, built to communicate one thing clearly: he builds real software systems that solve real problems.

## Stack

- Next.js 15
- React
- TypeScript
- Tailwind CSS
- Framer Motion
- Three.js
- React Three Fiber
- EmailJS

## Folder Structure

```txt
app/
  globals.css
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  sections/
  ui/
  visuals/
data/
  currentFocus.ts
  journey.ts
  projects.ts
  skills.ts
  socials.ts
public/
  images/
  resume.pdf
types/
  portfolio.ts
```

## Editing Content

Priyadarshan should not need to edit components for normal portfolio updates.

- Projects: `data/projects.ts`
- Skills and tools: `data/skills.ts`
- Social links, site URL, email, resume path: `data/socials.ts`
- Journey story: `data/journey.ts`
- Hero, current focus, about, and activity: `data/currentFocus.ts`
- Resume file: `public/resume.pdf`

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## EmailJS Setup

Create a `.env.local` file from `.env.example`.

```bash
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

The contact form sends:

- `from_name`
- `reply_to`
- `message`

## Deployment

Vercel is the simplest deployment target.

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Add the EmailJS environment variables.
4. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
5. Deploy.

The app includes metadata, Open Graph tags, Twitter metadata, JSON-LD, `robots.txt`, and `sitemap.xml`.

## Design Constraints

The visual system uses only the requested monochrome palette:

- `#000000`
- `#0D0D0D`
- `#111111`
- `#1A1A1A`
- `#FFFFFF`
- `#D9D9D9`
- `#8C8C8C`

The Three.js hero visual is a digital trust network, not a rotating primitive. It represents trust, identity, verification, blockchain proof, and data flow.
