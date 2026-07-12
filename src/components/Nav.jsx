import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { person } from "../data/content.js";
import { EASE } from "./Reveal.jsx";

// Hash links route through "/" so they also work from project pages
const links = [
  { label: "Work", href: "/#work", index: "01" },
  { label: "Now", href: "/#now", index: "02" },
  { label: "About", href: "/#about", index: "03" },
  { label: "Contact", href: "/#contact", index: "04" },
];

export default function Nav() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160);
    setScrolled(y > 24);
  });

  return (
    <motion.header
      animate={{ y: hidden ? "-110%" : "0%" }}
      transition={{ duration: 0.45, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-paper/80 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-mono text-sm font-medium tracking-[0.18em] uppercase">
          {person.name}
          <span className="text-muted"> — {person.initials}©</span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className="group relative font-mono text-xs tracking-[0.16em] text-ink/70 uppercase transition-colors hover:text-ink"
            >
              <span className="mr-1 text-[0.6rem] text-muted">{link.index}</span>
              {link.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        <Link
          to="/#contact"
          className="border border-ink/30 px-5 py-2 font-mono text-xs tracking-[0.16em] uppercase transition-colors duration-300 hover:bg-ink hover:text-paper"
        >
          Get in touch
        </Link>
      </nav>
    </motion.header>
  );
}
