# LearnFlow — Student Learning Dashboard

A production-grade, futuristic student learning dashboard built with Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Architecture Decisions

### Server / Client Component Split

| Component | Type | Reason |
|-----------|------|--------|
| `app/page.tsx` | **Server** | Root page — wraps the shell and triggers Suspense |
| `DashboardData` (inside `page.tsx`) | **Server** | Supabase query lives here — no client fetch |
| `DashboardShell` | **Client** | Needs `useState` (sidebar collapse) and `usePathname` (active route) |
| `DashboardContent` | **Client** | Drives staggered Framer Motion entry animation |
| All card tiles | **Client** | Use `useSpring`, `useMotionValue`, `useMemo`, hover interactions |
| `app/loading.tsx` | **Server** | Pure skeleton UI, no interactivity |
| `app/error.tsx` | **Client** | Needs `reset()` callback from Next.js |

**Rule:** Any component that uses `useState`, `useEffect`, Framer Motion hooks, or browser APIs is a Client Component. Everything else stays as a Server Component. Data **never** fetches on the client.

### Supabase Setup

1. Create a project at [supabase.com](https://supabase.com)
2. Copy `.env.example` → `.env.local` and fill in your credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```
3. Run the migration in the Supabase SQL editor:
   ```sql
   CREATE TABLE courses (
     id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
     title text NOT NULL,
     progress integer NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
     icon_name text NOT NULL DEFAULT 'BookOpen',
     created_at timestamptz NOT NULL DEFAULT now()
   );

   ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

   CREATE POLICY "courses_select" ON courses FOR SELECT TO authenticated USING (true);
   CREATE POLICY "courses_insert" ON courses FOR INSERT TO authenticated WITH CHECK (true);
   CREATE POLICY "courses_update" ON courses FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
   CREATE POLICY "courses_delete" ON courses FOR DELETE TO authenticated USING (true);

   INSERT INTO courses (title, progress, icon_name) VALUES
     ('Advanced React Patterns', 72, 'Code2'),
     ('TypeScript Mastery', 45, 'Rocket'),
     ('System Design Fundamentals', 28, 'Layers'),
     ('Next.js Architecture', 89, 'FileCode');
   ```

### Animation Strategy

**Framer Motion patterns used:**

| Pattern | Usage | Why |
|---------|-------|-----|
| `staggerContainer` + `fadeUpItem` variants | Dashboard grid | Cards enter sequentially after data loads |
| `layoutId="sidebar-pill"` | Active nav indicator | Spring-driven shared layout animation, no flicker |
| `layoutId="mobile-pill"` | Mobile active tab bar | Same mechanism on mobile |
| `scaleX` progress bars | Hero + Course tiles | GPU-composited transform instead of `width` animation — zero layout thrashing |
| `useSpring` counter | Stat tiles | Spring physics for number counting |
| `AnimatePresence` | Sidebar labels | Smooth fade when sidebar collapses |

**Constraints applied:**
- Hover effects use **only** `transform` (scale) and `opacity` — never `width`, `height`, `margin`, `padding`
- Sidebar uses flex layout — `<main>` has no animated properties, only the sidebar `width` changes
- `will-change: transform` on progress bar elements for GPU layer promotion
- `prefers-reduced-motion` collapses all animations to 0.01ms via CSS media query

### Visual Design System

- **Background:** `#09090B` — deep black
- **Surfaces:** `glass-card` — `rgba(18,18,22,0.7)` + `backdrop-filter: blur(16px)`
- **Mesh gradients:** Per-card radial gradient layers (`.mesh-1`, `.mesh-2`, `.mesh-3`)
- **Ambient glows:** Fixed, blurred radial gradients behind the entire layout
- **Noise overlay:** 2.5% opacity SVG fractal noise for premium texture
- **Glow accents:** Per-card `box-shadow` glows triggered by `hover:glow-*` utilities
- **Color ramps:** Blue, Cyan, Emerald, Amber, Rose — each with 10/15/20/25/30% opacity tints

### Accessibility

- All nav items have `aria-current="page"` on active route
- Sidebar collapse button has `aria-label` + `aria-expanded`
- Progress bars are visually labelled with percentage
- Activity heatmap uses `role="grid"` + `role="row"` + `role="gridcell"` with `aria-label` per cell
- Screen-reader-only `<h2>` headings on each dashboard section via `sr-only`
- `focus-ring` utility applies `focus-visible:ring-2` (keyboard-only, not mouse)
- Decorative elements (`aria-hidden="true"`) excluded from screen reader flow
- Minimum 44×44px touch targets on mobile nav
- Color contrast: all text meets WCAG AA (white/90 on dark surface ≈ 12:1)

### Performance Optimizations

- Server Components for all data fetching — zero client-side waterfalls
- `Suspense` boundary around `DashboardData` — shows skeleton immediately
- `useMemo` on activity data generation (prevents re-computation on re-renders)
- `will-change: transform` on animated progress bars
- Framer Motion animations use `transform` + `opacity` only — compositor-thread only
- Ambient glows are fixed `div`s with CSS `blur` — no JS cost after initial render
- Noise overlay is a static inline SVG data URL — no network request
- Lucide icons are tree-shaken (imported individually)

## Local Development

```bash
npm install
cp .env.example .env.local
# Fill in Supabase credentials
npm run dev
```

## Deployment

### Netlify (configured)
The `netlify.toml` is pre-configured with `@netlify/plugin-nextjs`. Push to your linked repository — it deploys automatically.

Required environment variables in Netlify dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Vercel
```bash
npx vercel
```
Set the same two environment variables in the Vercel project settings.

## Project Structure

```
app/
  layout.tsx         Root layout — Inter font, dark class
  page.tsx           Server Component — Supabase fetch + Suspense
  loading.tsx        Skeleton Bento matching final layout
  error.tsx          Graceful error UI with retry button
  globals.css        Design tokens, glass/mesh/glow utilities

components/
  dashboard/
    dashboard-shell.tsx   Collapsible sidebar + mobile nav (Client)
    dashboard-content.tsx Staggered Framer Motion grid (Client)
  cards/
    hero-tile.tsx         Welcome, date, streak, daily progress
    course-tile.tsx       Dynamic icon + scaleX progress bar
    activity-tile.tsx     GitHub-style contribution heatmap
    stats-tiles.tsx       Spring-animated number counters
    streak-widget.tsx     7-day flame calendar

lib/
  supabase/server.ts  Supabase client initialization
  icons.ts            Dynamic Lucide icon registry
  animations.ts       Shared Framer Motion variants

types/
  index.ts            Course + shared TypeScript interfaces
```

## Challenges & Solutions

### 1. Server vs Client Component Boundaries

One challenge was determining which parts of the dashboard should remain Server Components and which required Client Components.

The solution was to keep all data fetching inside Server Components while limiting Client Components to Framer Motion animations, sidebar state management, and interactive UI elements. This preserved the performance benefits of React Server Components while still enabling rich interactions.

### 2. Hydration Consistency

The activity heatmap originally generated date-based mock data that produced different results between server and client environments.

To solve this, activity data generation was made deterministic using a fixed date window and stable hashing logic so that both server-rendered and client-rendered output remain identical.

### 3. Zero Layout Shift Animations

The challenge specification emphasized avoiding layout shifts during interactions.

Progress indicators were implemented using CSS transforms (`scaleX`) rather than animating width. Hover effects rely exclusively on transforms and opacity, ensuring animations remain GPU-accelerated and do not trigger layout recalculations.


## Evaluation Criteria Mapping

### Data Architecture & Next.js

* Data fetched through Next.js Server Components
* Supabase PostgreSQL integration
* Suspense-based loading states
* Dedicated error boundary

### Framer Motion

* Staggered card entrance animations
* Shared layout navigation indicator
* Spring-based hover interactions
* GPU-accelerated transform animations

### Code Quality & Type Safety

* Modular component architecture
* Shared TypeScript interfaces
* Separation of concerns between UI, animation, and data layers

### Visual Fidelity & Responsiveness

* Dark-mode-only premium design system
* Bento Grid layout
* Desktop, tablet, and mobile adaptations
* Accessible interaction patterns

