import { motion } from "framer-motion";
import { Link, Navigate, useParams } from "react-router-dom";
import { person, projects } from "../data/content.js";
import Reveal, { EASE } from "../components/Reveal.jsx";
import AnimatedText from "../components/AnimatedText.jsx";
import Magnetic from "../components/Magnetic.jsx";
import Mockup from "../components/Mockup.jsx";

/** Turns a YouTube/Vimeo watch URL into its embeddable form. */
function toEmbedUrl(url) {
  const youtube = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (youtube) return `https://www.youtube.com/embed/${youtube[1]}`;
  const vimeo = url.match(/vimeo\.com\/(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`;
  return url;
}

function DemoVideo({ project }) {
  if (!project.video) {
    // No video yet — show the placeholder artwork with a note
    return (
      <div className="relative aspect-video overflow-hidden border border-line bg-panel">
        <Mockup variant={project.mockup} />
        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-ink/60 to-transparent p-5">
          <span className="font-mono text-xs tracking-[0.2em] text-paper uppercase">
            Demo video coming soon
          </span>
        </div>
      </div>
    );
  }

  const isEmbed = /youtube\.com|youtu\.be|vimeo\.com/.test(project.video);
  return (
    <div className="aspect-video overflow-hidden border border-line bg-coal">
      {isEmbed ? (
        <iframe
          src={toEmbedUrl(project.video)}
          title={`${project.title} demo video`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <video src={project.video} controls playsInline className="h-full w-full" />
      )}
    </div>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return <Navigate to="/" replace />;

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <motion.main
      key={slug}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE }}
      className="mx-auto max-w-6xl px-6 pt-32 pb-24"
    >
      <div className="flex items-baseline justify-between font-mono text-xs tracking-[0.2em] text-muted uppercase">
        <Link to="/#work" className="transition-colors hover:text-ink">
          ← All work
        </Link>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <AnimatedText
        as="h1"
        text={project.title}
        active
        delay={0.15}
        className="mt-10 font-serif text-[clamp(3rem,9vw,7rem)] leading-none tracking-[-0.03em]"
      />

      <Reveal delay={0.25}>
        <div className="mt-10 flex flex-col gap-4 border-y border-line py-5 font-mono text-xs tracking-[0.14em] uppercase md:flex-row md:items-center md:justify-between">
          <span>{project.type}</span>
          <span className="text-muted">{project.tags.join(" / ")}</span>
          <span className="text-muted">{project.year}</span>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="group relative w-fit"
          >
            GitHub ↗
            <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ink transition-transform duration-300 group-hover:scale-x-100" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.35}>
        <div className="mt-14">
          <DemoVideo project={project} />
        </div>
      </Reveal>

      <div className="mt-20 grid gap-14 lg:grid-cols-[1.3fr_1fr]">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
            Overview
          </p>
          <div className="mt-6 max-w-xl space-y-5 text-base leading-relaxed text-muted">
            {project.overview.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <Magnetic className="mt-12">
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-4 border border-ink/30 px-8 py-4 font-mono text-sm tracking-[0.12em] uppercase transition-colors duration-300 hover:bg-ink hover:text-paper"
            >
              View source on GitHub
              <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
            Highlights
          </p>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-5 py-4 text-sm leading-relaxed">
                <span className="font-mono text-[11px] text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {highlight}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {next.slug !== project.slug && (
        <Reveal delay={0.1}>
          <Link
            to={`/work/${next.slug}`}
            data-cursor="view"
            className="group mt-28 block border-t border-line pt-10"
          >
            <span className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
              Next project
            </span>
            <span className="mt-3 flex items-baseline justify-between">
              <span className="font-serif text-4xl tracking-[-0.02em] transition-transform duration-500 group-hover:translate-x-3 md:text-6xl">
                {next.title}
              </span>
              <span className="text-2xl transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                ↗
              </span>
            </span>
          </Link>
        </Reveal>
      )}

      <div className="mt-24 flex flex-col gap-4 border-t border-line pt-8 font-mono text-xs tracking-[0.1em] text-muted uppercase md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {person.name}
        </p>
        <Link to="/#contact" className="transition-colors hover:text-ink">
          Get in touch →
        </Link>
      </div>
    </motion.main>
  );
}
