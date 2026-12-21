# NILANCHAL.PATRA — Immersive Digital Universe

A cinematic 3D developer portfolio built with Next.js App Router, React, Three.js, React Three Fiber, Framer Motion, GSAP, and Tailwind CSS.

## Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content configuration

Editable portfolio content is centralized in:

- `src/data/profile.ts`
- `src/data/skills.ts`
- `src/data/experience.ts`
- `src/data/projects.ts`
- `src/data/services.ts`

Experience and project arrays intentionally contain no fabricated information.

## Contact integration

Set an optional webhook URL in `.env.local`:

```env
CONTACT_WEBHOOK_URL=https://your-integration.example.com/contact
```

The route is at `src/app/api/contact/route.ts` and performs server-side validation.

## Production

```bash
npm run build
npm start
```
