import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { projects } from "../data/content.js";
import Reveal, { EASE } from "./Reveal.jsx";
import AnimatedText from "./AnimatedText.jsx";
import Mockup from "./Mockup.jsx";

function ProjectRow({ project, index, onHover }) {
  return (
    <Reveal delay={index * 0.08} y={24}>
      <Link
        to={`/work/${project.slug}`}
        data-cursor="view"
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        className="group relative block overflow-hidden border-t border-line last:border-b"
      >
        {/* Ink fill that sweeps up on hover */}
        <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />

        <div className="relative grid items-baseline gap-2 px-2 py-10 transition-colors duration-300 group-hover:text-paper md:grid-cols-[4rem_1fr_auto] md:gap-8 md:px-4">
          <span className="font-mono text-xs text-muted transition-colors duration-300 group-hover:text-paper/50">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div>
            <h3 className="font-serif text-4xl tracking-[-0.02em] transition-transform duration-500 ease-out group-hover:translate-x-3 md:text-6xl">
              {project.title}
            </h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted transition-colors duration-300 group-hover:text-paper/60">
              {project.description}
            </p>
          </div>

          <div className="flex items-baseline gap-6 md:flex-col md:items-end md:gap-2">
            <span className="font-mono text-xs tracking-[0.16em] uppercase">
              {project.type}
            </span>
            <span className="font-mono text-[11px] text-muted transition-colors duration-300 group-hover:text-paper/50">
              {project.tags.join(" / ")}
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function Work() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(null);

  // Preview panel trails the cursor on desktop
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 20, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 150, damping: 20, mass: 0.5 });

  const onMouseMove = (e) => {
    const rect = sectionRef.current.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
          01 — Selected work
        </p>
      </Reveal>
      <AnimatedText
        text="Projects I've Recently Worked On"
        className="mt-4 font-serif text-4xl tracking-[-0.02em] md:text-6xl"
      />

      <div ref={sectionRef} onMouseMove={onMouseMove} className="relative mt-16">
        {projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} index={i} onHover={setActive} />
        ))}

        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-10 hidden w-[24rem] lg:block"
          style={{ x: springX, y: springY, translateX: "2rem", translateY: "-50%" }}
          animate={{
            opacity: active !== null ? 1 : 0,
            scale: active !== null ? 1 : 0.9,
            rotate: active !== null ? -2 : 0,
          }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          <div className="aspect-[16/10] overflow-hidden border border-line bg-panel shadow-[0_32px_64px_-24px_rgba(0,0,0,0.35)]">
            {active !== null && <Mockup variant={projects[active].mockup} />}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
