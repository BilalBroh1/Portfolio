import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { person } from "../data/content.js";
import { EASE } from "./Reveal.jsx";
import AnimatedText from "./AnimatedText.jsx";

/** Full-width typographic hero. `ready` gates the entrance until the preloader lifts. */
export default function Hero({ ready }) {
  const ref = useRef(null);

  // The headline drifts up and fades slightly as you scroll past it.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const exitY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const exitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  const fade = {
    hidden: { opacity: 0, y: 18 },
    show: (delay) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay, ease: EASE },
    }),
  };

  return (
    <section
      id="top"
      ref={ref}
      className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center px-6 pt-24"
    >
      <motion.div style={{ y: exitY, opacity: exitOpacity }}>
        <motion.div
          variants={fade}
          custom={0.1}
          initial="hidden"
          animate={ready ? "show" : "hidden"}
          className="mb-10 flex items-baseline justify-between border-b border-line pb-4 font-mono text-xs tracking-[0.22em] text-muted uppercase"
        >
          <span>{person.role}</span>
          <span className="hidden sm:inline">{person.location}</span>
        </motion.div>

        <AnimatedText
          as="h1"
          text={person.headline}
          active={ready}
          delay={0.25}
          stagger={0.06}
          className="max-w-5xl font-serif text-[clamp(2.8rem,8.5vw,6.8rem)] leading-[1.02] tracking-[-0.03em]"
        />

        <div className="mt-14 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <motion.p
            variants={fade}
            custom={0.9}
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            className="max-w-sm text-base leading-relaxed text-muted"
          >
            {person.intro}
          </motion.p>

          <motion.div
            variants={fade}
            custom={1.05}
            initial="hidden"
            animate={ready ? "show" : "hidden"}
            className="flex items-center gap-8"
          >
            <a
              href="#work"
              className="group relative font-mono text-xs tracking-[0.2em] uppercase"
            >
              Selected work ↓
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-100 bg-ink transition-transform duration-500 group-hover:scale-x-0" />
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-muted transition-transform delay-150 duration-500 group-hover:scale-x-100" />
            </a>
            <a
              href="#contact"
              className="font-mono text-xs tracking-[0.2em] text-muted uppercase transition-colors hover:text-ink"
            >
              Contact →
            </a>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        variants={fade}
        custom={1.3}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="absolute bottom-8 left-6 flex items-center gap-3"
      >
        <span className="scroll-line block h-12 w-px bg-ink/40" />
        <span className="font-mono text-[10px] tracking-[0.3em] text-muted uppercase">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
