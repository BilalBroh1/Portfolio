import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { person } from "../data/content.js";
import { EASE } from "./Reveal.jsx";

// Play the curtain only on the first visit, not every return to the home page
let hasPlayed = false;

/**
 * Intro curtain: the name reveals letter-by-letter on a black field, then the
 * whole panel lifts away. Calls onDone just before lifting so the hero can
 * start animating underneath it.
 */
export default function Preloader({ onDone }) {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduced && !hasPlayed);

  useEffect(() => {
    if (!visible) {
      onDone();
      return;
    }
    hasPlayed = true;
    const done = setTimeout(onDone, 1500);
    const hide = setTimeout(() => setVisible(false), 1600);
    return () => {
      clearTimeout(done);
      clearTimeout(hide);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const letters = person.name.split("");

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-coal"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="overflow-hidden">
            <div className="flex">
              {letters.map((letter, i) => (
                <motion.span
                  key={i}
                  className="font-serif text-4xl text-paper md:text-6xl"
                  initial={{ y: "120%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.7, delay: 0.15 + i * 0.04, ease: EASE }}
                >
                  {letter === " " ? " " : letter}
                </motion.span>
              ))}
            </div>
          </div>
          <motion.span
            className="absolute bottom-8 font-mono text-xs tracking-[0.3em] text-paper/40 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            Portfolio — {new Date().getFullYear()}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
