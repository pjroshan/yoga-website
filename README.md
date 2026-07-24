# Transform with Yoga

Premium wellness website for **Transform with Yoga**, founded by Dr. Harsha Mohan (BAMS, MSc Yoga).

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
- next-themes (dark mode)
- MDX blog (`content/blog`)
- Formspree forms

## Getting started

```bash
# Use Node 20+
nvm use 20

npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Configure in `.env.local`:

- `NEXT_PUBLIC_SITE_URL` — canonical site URL
- `NEXT_PUBLIC_FORMSPREE_CONTACT`
- `NEXT_PUBLIC_FORMSPREE_BOOKING`
- `NEXT_PUBLIC_FORMSPREE_NEWSLETTER`

Until Formspree IDs are set, forms succeed in demo mode without sending email.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — start production server
- `npm run lint` — ESLint

## Content

- Site copy and listings: `lib/data/`
- Blog posts: `content/blog/*.mdx`
- Image placeholders: `public/images/`
