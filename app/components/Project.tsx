'use client';

// Per-project repo links aren't on the resume — they fall back to the GitHub profile.
// Replace `link` with the exact repository URL for each project.
const GITHUB = 'https://github.com/Meghana0955';

const TONES = ['bg-blush', 'bg-mist', 'bg-lilac'];

const PROJECTS = [
  {
    title: 'Climate and Environmental Intelligence RAG Assistant',
    tags: ['Python', 'RAG', 'Embeddings', 'Vector Search', 'LLM'],
    points: [
      'Built a RAG-based question answering application to provide reliable information on climate and environmental topics using a curated knowledge base.',
      'Processed source documents through text extraction, chunking and embedding generation, followed by vector-based search to retrieve relevant information.',
      'Used retrieved context with a large language model to generate relevant, source-grounded responses to user queries.',
    ],
    link: GITHUB,
  },
  {
    title: 'AI-Based Interview Monitoring System',
    tags: ['Python', 'Flask', 'MediaPipe', 'OpenCV', 'Next.js', 'SQLite'],
    points: [
      'Built a webcam-based application to monitor basic interview behaviors and analyze events during an interview session.',
      'Used OpenCV and MediaPipe for face detection — including missing-face and multiple-face detection — along with facial landmark-based gaze tracking.',
      'Developed a Flask backend with Next.js and SQLite to manage sessions, store monitoring data, display dashboards and generate interview feedback.',
    ],
    link: GITHUB,
  },
  {
    title: 'Synthetic Medical Image Generation using DCGAN',
    tags: ['PyTorch', 'Python', 'Flask', 'Google Colab'],
    points: [
      'Developed a Deep Convolutional GAN with Generator and Discriminator networks to generate synthetic chest X-ray images.',
      'Preprocessed the image dataset and trained the DCGAN using PyTorch while experimenting with model architecture and training parameters.',
      'Integrated the trained model with a Flask API to provide synthetic image generation through an application interface.',
    ],
    link: GITHUB,
  },
];

export default function Projects() {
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
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal self-start rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white md:self-auto"
          >
            More on GitHub ↗
          </a>
        </div>

        <div className="space-y-6">
          {PROJECTS.map((p, i) => (
            <article
              key={p.title}
              className={`reveal lift grid gap-8 rounded-[2rem] ${TONES[i]} p-8 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-12`}
            >
              <div className="flex flex-col">
                <span className="font-serif text-6xl italic leading-none text-ink/20">0{i + 1}</span>
                <h3 className="mt-5 font-serif text-2xl leading-snug text-ink sm:text-3xl">{p.title}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <li key={t} className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-ink/70">
                      {t}
                    </li>
                  ))}
                </ul>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 self-start text-sm font-semibold text-ink transition-all hover:gap-4"
                >
                  View on GitHub <span aria-hidden>→</span>
                </a>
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
      </div>
    </section>
  );
}
