import { useState } from "react";
import { Link } from "react-router-dom";
import { person } from "../data/content";

export default function Nav() {
  const [light, setLight] = useState(
    () => document.documentElement.dataset.theme === "light",
  );
  function toggle() {
    const theme = light ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    setLight(!light);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
  return (
    <header className="site-head wrap">
      <Link className="brand" to="/" aria-label={person.name + " home"} />
      <nav aria-label="Main">
        <Link to="/#work">Work</Link>
        <Link to="/#about">About</Link>
        <a
          className="external"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Résumé
        </a>
        <Link to="/#contact">Contact</Link>
        <button
          aria-label={light ? "Use dark theme" : "Use light theme"}
          onClick={toggle}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
          >
            {light ? (
              <path d="M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2m0-16-2 2M6 18l-2 2" />
              </>
            )}
          </svg>
        </button>
      </nav>
    </header>
  );
}
