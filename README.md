# EDUVERSE — Learn Today. Lead Tomorrow.

A playful, premium online learning platform (LMS) for kids, school students and university learners.
Built with **Next.js 15 (App Router) + React 19 + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide icons**.

> Portfolio demo: all people, reviews, revenue and payments are fictional. Paid enrolment uses a clearly labelled
> demo checkout. No card details are collected and nothing is charged.

## Features
- **Home**: announcement bar, animated hero with mascot, learning worlds by age (Kids / Teens / University), featured courses with tabs, categories, playable mini quiz with XP, why-us, animated stats, instructors, testimonials marquee, pricing with monthly/yearly toggle, FAQ, newsletter with validation.
- **Course catalog**: search, filters (age, category, level, price), sorting (popular, newest, rating, price), URL-synced, mobile filter sheet.
- **Course details**: intro video preview, curriculum accordion, objectives, requirements, instructor, rating breakdown, reviews (enrolled users can post), wishlist, share, related courses.
- **Online classroom**: demo video player (play, seek, speed, captions), chapter navigation, previous/next, completion tracking, downloadable resources, notes, checkpoint quizzes.
- **Student dashboard**: welcome, XP and levels, streaks, continue learning, upcoming lessons, activity chart, recent activity, badges, my courses, certificates, wishlist, profile and settings (avatar, dark mode, reminders, kid-safe mode, reset demo).
- **Instructor studio**: profile, stats, performance charts, create/edit courses with lessons and live preview, submit for review, students, feedback, revenue (demo).
- **Admin panel**: platform stats and charts, manage users (role, suspend), courses, review submissions (approve/reject), categories (hide/show), site content (announcement + hero headline).
- **Auth**: student and instructor registration, login, forgot password, validation, role-based access, one-click demo accounts.
- **Extras**: printable certificates, notifications, toasts, confetti, dark/light mode, SEO metadata, sitemap, robots, accessible markup, reduced-motion support.
- All course art, avatars and the owl mascot are **original SVG drawn in code** (no stock images, no licensing issues).

## Demo accounts (password `demo1234`)
| Role | Email |
|---|---|
| Student | student@eduverse.demo |
| Instructor | instructor@eduverse.demo |
| Admin | admin@eduverse.demo |

Data is saved in the browser's `localStorage` (key `eduverse-state-v1`). Use *Profile & settings → Reset demo data* to start fresh.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```
Requires Node.js 18.18+ (20 or 22 recommended).

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com → **Add New → Project** → import the repo.
3. Framework preset: **Next.js** (defaults are fine). No environment variables needed.
4. Click **Deploy**.

## Project structure
```
src/app          routes (home, courses, courses/[slug], learn/[slug], dashboard, instructor, admin, login, register, forgot-password, certificate/[slug])
src/components   UI building blocks (Navbar, Footer, CourseCard, Quiz, Charts, Art, DashShell, …)
src/lib/data.ts  courses, categories, instructors, quizzes, plans, FAQs
src/lib/store.tsx  demo state (auth, enrollments, progress, XP, notes, reviews, admin) in localStorage
```

## Connecting a real backend
`src/lib/store.tsx` is the single place that reads and writes data. Swap its functions for Supabase (auth + Postgres)
or any API to make it production-ready; the UI does not need to change.
