# Mahmoud Al Hussein — Personal Portfolio

A modern, responsive, bilingual (**English LTR / Arabic RTL**) personal portfolio built with React, TypeScript, Vite, and Tailwind CSS v4. Designed for fast static hosting on free platforms such as **Cloudflare Pages** or **GitHub Pages**.

All professional information is strictly sourced from the approved `portfolio_content.md` file and kept separate from presentation components inside `src/data/portfolio.ts`.

---

## Project Structure

```text
├── public/
│   ├── _headers              # Security & cache headers (Cloudflare Pages)
│   ├── _redirects            # SPA fallback rule (Cloudflare Pages)
│   ├── favicon.svg           # Minimalist monogram favicon
│   ├── images/
│   │   └── mahmoud-avatar.webp # Cropped portrait headshot (600x600 WebP)
│   ├── robots.txt            # Search engine indexing rules
│   └── sitemap.xml           # Starter XML sitemap (update URL after deploy)
├── .github/workflows/
│   └── deploy-pages.yml      # Optional free GitHub Pages CI/CD workflow
├── netlify.toml              # Free Netlify static hosting config
├── vercel.json               # Free Vercel static hosting config
├── src/
│   ├── components/
│   │   ├── visuals/
│   │   │   ├── FocusPillarGraphic.tsx # Technical SVG thumbnails for 4 pillars
│   │   │   ├── HeroInfraDiagram.tsx   # Server rack / topology / cloud-security SVG
│   │   │   └── IdsPreviewDiagram.tsx  # IDS traffic monitoring & anomaly alert frame
│   │   ├── Navbar.tsx                        # Sticky header, EN/AR toggle, Dark/Light toggle
│   │   ├── ProfileAvatar.tsx                 # Circular portrait with monogram fallback
│   │   ├── HeroSection.tsx                   # Intro, avatar, CTAs, architecture card
│   │   ├── AboutSection.tsx                  # Summary and 4 focus pillars
│   │   ├── ExperienceSection.tsx             # Work experience vertical timeline
│   │   ├── SkillsSection.tsx                 # Categorized technical skills & career focus
│   │   ├── ProjectsSection.tsx               # Featured graduation project
│   │   ├── EducationCertificationsSection.tsx # Education + filterable certifications
│   │   ├── VolunteeringSection.tsx           # Community & volunteering roles
│   │   ├── AchievementsSection.tsx           # Documented professional highlights
│   │   ├── ContactFooter.tsx                 # Email copy, LinkedIn, CV & GitHub status
│   │   └── SectionHeader.tsx                 # Reusable section heading component
│   ├── data/
│   │   └── portfolio.ts      # Single source of truth for all EN & AR content
│   ├── hooks/
│   │   └── useReveal.ts      # Lightweight scroll fade-in hook (reduced-motion safe)
│   ├── types/
│   │   └── portfolio.ts      # TypeScript interfaces for structured content
│   ├── App.tsx               # Root layout, theme & language state persistence
│   ├── index.css             # Tailwind v4 setup, dark variant, fonts & tokens
│   └── main.tsx              # React entry point
├── index.html                # SEO meta tags, Open Graph, JSON-LD, fonts
├── package.json
└── vite.config.ts
```

---

## Local Development

```bash
npm install
npm run dev      # Starts dev server on http://localhost:3000
npm run lint     # Runs TypeScript type checking
npm run build    # Produces static production build in ./dist
npm run preview  # Previews the production build locally
```

---

## How to Update Portfolio Content

All copy, dates, skills, projects, volunteering roles, education, and certifications live in **`src/data/portfolio.ts`**. You rarely need to touch any React component.

### 1. Add Your GitHub Profile URL
In `src/data/portfolio.ts`:
```ts
export const SITE_CONFIG: SiteConfig = {
  ...
  githubUrl: 'https://github.com/your-username',
};
```

### 2. Enable Direct CV PDF Download
1. Place your PDF file at `public/cv.pdf`.
2. In `src/data/portfolio.ts`, update:
```ts
export const SITE_CONFIG: SiteConfig = {
  ...
  cvUrl: '/cv.pdf',
};
```
A **Download CV** button will automatically appear in the Hero and Contact sections.

### 3. Add Your Graduation Project Links
In `src/data/portfolio.ts`, inside `PROJECTS[0]`:
```ts
slidesUrl: 'https://docs.google.com/presentation/d/YOUR_SLIDES_ID/view',
githubUrl: 'https://github.com/your-username/your-repo',
```

### 4. Add New Experience, Projects, or Certifications
Append a new object with both `en` and `ar` values to:
- `WORK_EXPERIENCE`
- `PROJECTS`
- `CERTIFICATIONS`
- `VOLUNTEERING`
- `SKILL_GROUPS`
- `ACHIEVEMENTS`

### 5. Update SEO Sitemap & Robots URL After Deployment
After deploying to your free hosting URL (for example `https://mahmoud-al-hussein.pages.dev`):
- Update `<loc>` in `public/sitemap.xml`
- Update `Sitemap:` in `public/robots.txt`

---

## Free Deployment Options

### 3-Step Quick Deploy: Vercel or Netlify
1. Push this repository to GitHub (main branch).
2. Import the repository in **Vercel** (`vercel.com/new`) or **Netlify** (`app.netlify.com/start`) — both auto-detect `vercel.json` / `netlify.toml` with `npm run build` and output directory `dist`.
3. Click **Deploy** to get a free HTTPS URL (`*.vercel.app` or `*.netlify.app`), then update `public/sitemap.xml` and `public/robots.txt` with your live URL.

### Option C: Cloudflare Pages
Cloudflare Pages serves static Vite sites cleanly at `/` with free SSL and automatic GitHub deploys.

1. Push this repository to a GitHub account.
2. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your GitHub repository.
4. Configure build settings:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
5. Click **Save and Deploy**. Your site will be live on a free `*.pages.dev` URL (and automatically updates on every push to `main`).

### Option D: GitHub Pages
1. Push this repository to GitHub with `main` as the default branch.
2. If deploying as a project site (`https://<username>.github.io/<repo-name>/`), add `base: '/<repo-name>/'` inside `defineConfig(...)` in `vite.config.ts`. (Skip this step if using a user site repo named `<username>.github.io`.)
3. In your GitHub repo, go to **Settings** → **Pages** → under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The included `.github/workflows/deploy-pages.yml` workflow will build and publish `dist/` automatically on every push to `main`.

---

## Assets Still Needed (Optional)

- **CV PDF (`public/cv.pdf`)**: Currently shows "CV available on request" with a pre-filled email request link until attached.
- **Google Slides URL**: Currently displayed as "Presentation Link — Coming Soon" in the Featured Project card.
- **Deployed URL**: Update `public/sitemap.xml` and `public/robots.txt` once hosted.
