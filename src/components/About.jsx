import { motion } from "framer-motion";
import { about, person, skills } from "../data/content.js";
import Reveal, { EASE } from "./Reveal.jsx";
import AnimatedText from "./AnimatedText.jsx";

export default function About() {
  return (
    <section id="about" className="border-y border-line bg-panel">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
            03 — About
          </p>
        </Reveal>
        <AnimatedText
          text="Curious by *nature,* engineer by training."
          className="mt-4 max-w-3xl font-serif text-4xl tracking-[-0.02em] md:text-6xl"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <div className="relative flex aspect-[4/5] max-w-sm items-end overflow-hidden bg-panel p-6">
              <img
                src="/images/me.png"
                alt={`Portrait of ${person.name}`}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="relative z-10 bg-gradient-to-t from-coal/70 to-transparent px-1 font-mono text-xs tracking-[0.25em] text-paper/90 uppercase">
                {person.name} — {person.location}
              </span>
            </div>
          </Reveal>

          <div className="flex flex-col gap-12">
            <Reveal delay={0.1}>
              <div className="max-w-xl space-y-5 text-base leading-relaxed text-muted">
                {about.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="divide-y divide-line border-y border-line">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="flex gap-6 py-4">
                    <dt className="w-32 shrink-0 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-sm">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <div>
              <Reveal delay={0.1}>
                <p className="mb-5 font-mono text-[11px] tracking-[0.22em] text-muted uppercase">
                  Toolkit
                </p>
              </Reveal>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.04, ease: EASE }}
                    className="border border-line px-3 py-1.5 font-mono text-xs text-ink/80 transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
