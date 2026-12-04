'use client';

const AWARDS = [
  { year: '2025', title: 'NASA Space Apps Challenge — Global Nominee', result: 'GalaxyGeeks · presented the project to the judging panel', links: [{ label: 'Live demo', href: 'https://galaxy-geeks.vercel.app' }] },
  { year: '2024', title: 'NASA Space Apps Challenge — Local Winner', result: 'Art & Technology Award for Orrery', links: [{ label: 'GitHub', href: 'https://github.com/Adhi1755/Orrery-web-app' }] },
  { year: '2025', title: 'Hackverse Hackathon, DSU — Third Prize', result: 'SkillSpark, an AI-powered learning platform', links: [{ label: 'Live demo', href: 'https://skill-spark-seven.vercel.app' }] },
  { year: '2025', title: 'Smart India Hackathon — University-Level Selection', result: 'AgriNova · interviewed farmers on-site to define the problem and solution scope', links: [{ label: 'GitHub', href: 'https://github.com/Meghana0955/AgriNova' }] },
];

const CERTS = [
  { title: 'Python (Basic & Intermediate) and SQL', issuer: 'HackerRank' },
  { title: 'Microsoft Azure Data Fundamentals (DP-900)', issuer: 'Microsoft' },
  { title: 'Data Analytics Job Simulation', issuer: 'Forage' },
];

export default function Recognition() {
  return (
    <section id="recognition" className="bg-blush/50">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32">
        <p className="reveal mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">Recognition</p>
        <h2 className="reveal max-w-2xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
          Hackathons, awards &amp; <span className="italic text-coral">credentials</span>.
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Awards timeline */}
          <div>
            <h3 className="reveal mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Awards</h3>
            <ol className="relative space-y-5 border-l-2 border-ink/15 pl-8">
              {AWARDS.map((a) => (
                <li key={a.title + a.year + a.result} className="reveal lift glass glow relative rounded-2xl p-6">
                  <span className="absolute -left-[2.62rem] top-7 h-4 w-4 rounded-full border-4 border-blush bg-coral" />
                  <span className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-paper">{a.year}</span>
                  <h4 className="mt-3 font-serif text-xl text-ink">{a.title}</h4>
                  <p className="mt-1 text-ink/65">{a.result}</p>
                  <p className="mt-3 flex gap-4">
                    {a.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-coral underline underline-offset-4">
                        {l.label} ↗
                      </a>
                    ))}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="reveal mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">Certifications</h3>
            <ul className="space-y-5">
              {CERTS.map((c) => (
                <li key={c.title} className="reveal lift glass glow rounded-2xl p-6 text-ink">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">{c.issuer}</p>
                  <h4 className="mt-3 font-serif text-xl leading-snug">{c.title}</h4>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
