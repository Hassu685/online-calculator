# Calculator Tools — Phase 1

Free online calculators and useful tools built with Next.js App Router, JavaScript/JSX, clean CSS and Framer Motion.

## Phase 1

This phase is intentionally database-free. Calculator calculations run in the browser and the site does not store calculation inputs or results.

Included calculators:

1. Percentage Calculator
2. Age Calculator
3. BMI Calculator
4. Discount Calculator
5. Loan Calculator
6. GPA Calculator
7. CGPA Calculator
8. Profit Margin Calculator
9. Date Difference Calculator
10. Unit Converter

## Stack

- Next.js App Router
- JavaScript / JSX only
- React
- Framer Motion
- Lucide React
- No TypeScript / TSX
- No Express
- No Prisma / database in Phase 1

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm start
```

## Environment

Create `.env.local` if needed:

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

The site URL is used for canonical URLs, sitemap, Open Graph and robots metadata.

## Testing

```bash
npm test
```

## Project structure

- `app/` — routes, pages, metadata, sitemap and robots
- `components/` — reusable UI and calculator components
- `lib/calculators/` — pure calculation logic
- `lib/content/` — SEO-focused calculator content
- `lib/registry.js` — single source of truth for calculator metadata
- `tests/` — calculator and content tests

## Future phases

Database, authentication, admin dashboard, content management, calculation history and analytics can be introduced later if they become useful. They are deliberately excluded from Phase 1 to keep the public calculator site fast and simple.

## Guides
Phase 1 now includes 10 practical SEO-focused calculator guides under `/guides`. The homepage shows the latest six guides and the Guides page lists all ten. The old empty `/blog` route redirects to `/guides` so visitors do not see a “Coming Soon” page.
