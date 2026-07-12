import { motion } from "framer-motion";
import { EASE } from "./Reveal.jsx";

/**
 * Word-by-word clip reveal for headlines. Wrap words in *asterisks* in the
 * source string to render them in italic serif.
 *
 * Two modes:
 *  - pass `active` (boolean) to control it manually (hero, gated on preloader)
 *  - omit `active` to trigger when scrolled into view (section headings)
 */
export default function AnimatedText({
  text,
  className = "",
  as: Tag = "h2",
  active,
  delay = 0,
  stagger = 0.05,
}) {
  const words = [];
  let italic = false;
  for (const raw of text.split(" ")) {
    let word = raw;
    if (word.startsWith("*")) {
      italic = true;
      word = word.slice(1);
    }
    const wordItalic = italic;
    if (word.endsWith("*")) {
      word = word.slice(0, -1);
      italic = false;
    }
    words.push({ word, italic: wordItalic });
  }

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: stagger, delayChildren: delay } },
  };
  const child = {
    hidden: { y: "115%" },
    show: { y: "0%", transition: { duration: 0.85, ease: EASE } },
  };

  const MotionTag = motion.create(Tag);
  const controlled = active !== undefined;

  return (
    <MotionTag
      className={className}
      variants={container}
      initial="hidden"
      {...(controlled
        ? { animate: active ? "show" : "hidden" }
        : { whileInView: "show", viewport: { once: true, margin: "-60px" } })}
    >
      {words.map(({ word, italic }, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            variants={child}
            className={`inline-block ${italic ? "font-serif italic" : ""}`}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
