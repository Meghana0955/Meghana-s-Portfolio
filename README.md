# Meghana N — Portfolio

**Live site:** <https://meghana-s-portfolio-seven.vercel.app>

Personal portfolio of Meghana N, a final-year B.Tech (Computer Science Engineering — Data Science) student at Dayananda Sagar University, Bengaluru, looking for a Junior Solutions Architect Intern role. Built with **Next.js 15**, **React 19**, **Tailwind CSS 4**, **GSAP** and **Framer Motion**.

## Sections

| Section | What's in it |
|---|---|
| **Welcome** | Intro screen where WELCOME lights up letter by letter, then column panels swipe away |
| **Hero** | Centered intro, rotating focus areas (solution design, RAG & LLM apps, API integration, computer vision), key stats |
| **About** | Bio, education card, grouped skill cards (APIs, programming, cloud, AI/ML, data) |
| **Projects** | Top three featured projects (Climate Almanac, Orange Defect Classification, RADA) plus a "Show all projects" list pulled live from GitHub |
| **Recognition** | Hackathon awards timeline (NASA Space Apps, Hackverse, Smart India Hackathon) and certifications |
| **Contact** | Working contact form (Nodemailer) plus email, phone, GitHub and LinkedIn |

## Design

- Warm cream and near-black palette with a frosted-glass card style (`.glass`, `.glow` in `app/globals.css`)
- **Playfair Display** for headings, **Poppins** for body text (loaded with `next/font`)
- Scroll-triggered reveals, smooth scrolling (Lenis) and a reduced-motion fallback

## Getting started

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

### Contact form

The form posts to `/api/contact`, which sends mail with Nodemailer. Create a `.env.local`:

```
EMAIL_USER=your-gmail-address
EMAIL_PASS=your-gmail-app-password
```

On Vercel, add the same two variables under **Project Settings → Environment Variables**.

## Project structure

```
app/
├── components/     # Home (hero), About, Project, Recognition, Connect, WelcomeScreen, Navigation
├── data/
│   ├── site.ts     # email, phone, GitHub, LinkedIn, resume path
│   └── projects.ts # featured projects, excluded repos, name overrides, offline fallback list
├── api/contact/    # Nodemailer route
└── globals.css     # theme tokens, glass utilities, animations
public/
└── Meghana_N.pdf   # resume
```

## Customising

- **Contact details and links:** `app/data/site.ts` (used by the Contact section).
- **Featured projects:** `FEATURED` in `app/data/projects.ts`. Every other public repository is fetched from the GitHub API at runtime (cached per session), with `FALLBACK_REPOS` used if the API is unavailable. Add a repo name to `EXCLUDED_REPOS` to hide it.
- **Colours:** theme tokens in `app/globals.css`. If you change a token, stop the dev server, delete `.next`, and start it again.
- **Fonts:** set in `app/layout.tsx`.
- **Resume:** replace `public/Meghana_N.pdf`.

## Deployment

The site is deployed on [Vercel](https://vercel.com). Pushes to `main` trigger a production deployment; pull requests get preview deployments.
