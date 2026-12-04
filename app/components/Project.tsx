'use client';

import { useEffect, useMemo, useState } from 'react';
import { SITE } from '../data/site';
import {
  EXCLUDED_REPOS,
  FALLBACK_REPOS,
  FEATURED,
  TITLE_OVERRIDES,
  type RepoCard,
} from '../data/projects';

const TONES = ['bg-blush', 'bg-mist', 'bg-lilac'];
const API = `https://api.github.com/users/${SITE.githubHandle}/repos?per_page=100&sort=pushed`;
const CACHE_KEY = 'gh-repos-v1';

const prettify = (name: string) =>
  TITLE_OVERRIDES[name] ??
  name.replace(/[-_]+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase());

export default function Projects() {
  const [repos, setRepos] = useState<RepoCard[]>(FALLBACK_REPOS);
  const [live, setLive] = useState(false);
  const [expanded, setExpanded] = useState(false);

  // Pull every public repo from GitHub; fall back to the bundled list on failure.
  useEffect(() => {
    let cancelled = false;
    const apply = (data: any[]) => {
      if (cancelled) return;
      setRepos(
        data
          .map((d) => ({
            name: d.name as string,
            description: d.description as string | null,
            language: d.language as string | null,
            topics: (d.topics ?? []) as string[],
            github: d.html_url as string,
            demo: (d.homepage as string) || null,
          }))
      );
      setLive(true);
    };
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached) return apply(JSON.parse(cached));
    } catch {}
    fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data) => {
        if (!Array.isArray(data)) return;
        try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch {}
        apply(data);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  const featuredRepos = useMemo(() => new Set(FEATURED.map((f) => f.repo)), []);
  const others = useMemo(
    () => repos.filter((r) => !featuredRepos.has(r.name) && !EXCLUDED_REPOS.includes(r.name)),
    [repos, featuredRepos],
  );

  return (
    <section id="projects" className="bg-white">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:py-32">
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="reveal mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-coral">Projects</p>
            <h2 className="reveal font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Things I&apos;ve <span className="italic text-coral">built</span>.
            </h2>
          </div>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal self-start rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white md:self-auto"
          >
            GitHub profile ↗
          </a>
        </div>

        {/* Top three */}
        <div className="space-y-6">
          {FEATURED.map((p, i) => (
            <article
              key={p.repo}
              className={`reveal lift grid gap-8 rounded-[2rem] ${TONES[i % TONES.length]} p-8 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12`}
            >
              <div className="flex flex-col">
                <span className="font-serif text-6xl italic leading-none text-ink/20">0{i + 1}</span>
                <h3 className="mt-5 font-serif text-2xl leading-snug text-ink sm:text-3xl">{p.title}</h3>
                <p className="mt-2 text-sm text-ink/60">{p.subtitle}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-ink/70">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
                    >
                      Live demo <span aria-hidden>↗</span>
                    </a>
                  )}
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 py-2.5 text-sm font-semibold text-ink transition-all hover:gap-4"
                  >
                    View on GitHub <span aria-hidden>→</span>
                  </a>
                </div>
              </div>

              <ul className="space-y-4 self-center text-sm leading-relaxed text-ink/70 sm:text-base">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                    {pt}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Everything else on GitHub */}
        {expanded && (
          <div id="more-projects" className="mt-12">
            <h3 className="fade-up mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-ink/50">
              More from GitHub {live && <span className="normal-case tracking-normal text-ink/35">· synced live</span>}
            </h3>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {others.map((r, i) => (
                <article
                  key={r.name}
                  style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}
                  className="fade-up lift flex flex-col rounded-3xl bg-paper p-7"
                >
                  <h4 className="font-serif text-xl leading-snug text-ink">{prettify(r.name)}</h4>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/65">
                    {r.description || 'Repository on GitHub — open it to see the code.'}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {[r.language, ...r.topics.slice(0, 3)].filter(Boolean).map((t) => (
                      <li key={t as string} className="rounded-full bg-white px-3 py-1 text-xs font-medium text-ink/70">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink">
                    <a href={r.github} target="_blank" rel="noopener noreferrer" className="underline decoration-coral decoration-2 underline-offset-4">
                      GitHub ↗
                    </a>
                    {r.demo && (
                      <a href={r.demo} target="_blank" rel="noopener noreferrer" className="underline decoration-coral decoration-2 underline-offset-4">
                        Live demo ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {others.length > 0 && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls="more-projects"
              className="reveal rounded-full border-2 border-ink px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
            >
              {expanded ? 'Show less' : `Show all projects (+${others.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
