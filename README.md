# Meghana N — Portfolio

Personal portfolio of Meghana N, a final-year B.Tech (Computer Science Engineering — Data Science) student at Dayananda Sagar University, Bengaluru. Built with **Next.js 15**, **Tailwind CSS 4**, **GSAP** and **Framer Motion**.

## Sections

| Section | What's in it |
|---|---|
| **Welcome** | White intro screen with an iris-close transition |
| **Hero** | Intro, rotating focus areas, key stats |
| **About** | Bio, education card, grouped skill cards |
| **Projects** | Climate RAG Assistant, AI Interview Monitoring System, DCGAN chest X-ray generator |
| **Recognition** | Hackathon awards timeline + certifications |
| **Contact** | Working contact form (Nodemailer) and social links |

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

## Customising

- **Content:** each section lives in `app/components/` (`Home.tsx`, `About.tsx`, `Project.tsx`, `Recognition.tsx`, `Connect.tsx`).
- **Colours & fonts:** theme tokens are in `app/globals.css`; fonts (Playfair Display + Poppins) are set in `app/layout.tsx`.
- **Project links:** set each project's `link` in `Project.tsx` to its exact GitHub repository.
- **Resume:** `public/Meghana_N.pdf`.
