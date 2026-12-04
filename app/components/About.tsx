'use client';
import React from 'react';

const SKILLS = [
  { title: 'APIs & Integration', items: ['REST APIs', 'FastAPI', 'Flask', 'OpenAPI/Swagger', 'OAuth (Google Sign-In)', 'Third-Party API Integration'], tone: 'bg-mist' },
  { title: 'Programming', items: ['Python', 'SQL', 'TypeScript'], tone: 'bg-blush' },
  { title: 'Cloud & Deployment', items: ['Docker', 'Vercel', 'Render', 'Git', 'GitHub', 'GitHub Actions (CI/CD)'], tone: 'bg-lilac' },
  { title: 'AI & Machine Learning', items: ['RAG', 'Google Gemini API', 'pgvector', 'Open Knowledge Format', 'Prompt Engineering', 'Scikit-learn', 'TensorFlow/Keras', 'OpenCV', 'MediaPipe', 'Transfer Learning'], tone: 'bg-blush' },
  { title: 'Data & Databases', items: ['Pandas', 'NumPy', 'Power BI', 'EDA', 'PostgreSQL', 'MongoDB', 'MySQL'], tone: 'bg-mist' },
];

export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32">
        <p className="reveal mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">About me</p>

        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <h2 className="reveal font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Curious about the <span className="italic text-coral">story</span> behind every dataset.
            </h2>
            <div className="reveal mt-8 space-y-5 text-base leading-relaxed text-ink/70 sm:text-lg">
              <p>
                I&apos;m <strong className="font-semibold text-ink">Meghana N</strong>, a final-year B.Tech student in{' '}
                <strong className="font-semibold text-ink">Computer Science Engineering (Data Science)</strong> at
                Dayananda Sagar University, Bengaluru, with a CGPA of{' '}
                <strong className="font-semibold text-ink">9.17/10</strong>.
              </p>
              <p>
                I focus on <strong className="font-semibold text-ink">technical solution design</strong>:
                translating requirements into working systems, integrating third-party APIs and deploying to
                production with Python and FastAPI.
              </p>
              <p>
                I&apos;ve gathered requirements directly from customers in the field and presented
                proof-of-concept solutions at national and international hackathons. I&apos;m currently looking
                for a <strong className="font-semibold text-ink">Junior Solutions Architect Intern</strong> role.
              </p>
              </div>
          </div>

          {/* Education card */}
          <aside className="reveal self-start rounded-3xl bg-mist p-8 text-ink">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">Education</p>
            <h3 className="mt-4 font-serif text-2xl leading-snug">Dayananda Sagar University</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              B.Tech — Computer Science Engineering (Data Science)
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5 text-sm">
              <span className="text-ink/60">Aug 2023 – May 2027</span>
              <span className="rounded-full bg-ink px-3 py-1 font-semibold text-white">CGPA 9.17</span>
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-ink/40">Bengaluru, India</p>
          </aside>
        </div>

        {/* Skills */}
        <h3 className="reveal mb-8 mt-20 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
          Toolbox<span className="text-coral">.</span>
        </h3>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((group) => (
            <div key={group.title} className={`reveal lift rounded-3xl p-7 ${group.tone}`}>
              <h4 className="text-sm font-semibold uppercase tracking-[0.14em] text-ink">{group.title}</h4>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
