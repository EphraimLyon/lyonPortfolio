# Ephraim Lyon — Portfolio

A modern, high-performance portfolio showcasing expertise across **Frontend**, **Backend**, **DevOps**, **Product Management**, and **Machine Learning**.

## Tech Stack

| Layer        | Technologies                                      |
|--------------|---------------------------------------------------|
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons |
| **Backend**  | Next.js API Routes (Node.js)                      |
| **Styling**  | Tailwind CSS + custom design system (glassmorphism, gradients, dark mode) |
| **Deployment** | **Vercel** (recommended)                        |

## Features

- Beautiful responsive design with dark / light mode
- Smooth animations (Framer Motion)
- Skills section covering all 5 domains
- Project showcase with tags
- Experience timeline
- Working contact form (API route)
- SEO-ready metadata
- Fully accessible & performant

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy to Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import the repo.
3. Click **Deploy**. Vercel auto-detects Next.js.

Alternative platforms that also work well:
- **Netlify** (with Next.js runtime)
- **Cloudflare Pages**
- **Railway** / **Render**

## Customization

Replace all instances of **"Alex Morgan"** and the placeholder content (projects, experience, contact email, social links) with your own information.

Key files:
- `src/components/*` — UI sections
- `src/app/api/contact/route.ts` — Backend contact handler (connect to Resend, SendGrid, or a database)
- `src/app/layout.tsx` — Metadata & fonts

## Project Structure

```
src/
├── app/
│   ├── api/contact/route.ts   ← Backend API
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   └── ThemeProvider.tsx
└── lib/utils.ts
```

---

Built with care to demonstrate full-stack craftsmanship.
