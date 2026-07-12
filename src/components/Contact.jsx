import { useEffect, useState } from "react";
import { person } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import AnimatedText from "./AnimatedText.jsx";
import Magnetic from "./Magnetic.jsx";

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

export default function Contact() {
  return (
    <footer id="contact" className="bg-coal text-paper">
      <div className="mx-auto max-w-6xl px-6 py-28">
        <Reveal>
          <p className="font-mono text-xs tracking-[0.28em] text-paper/40 uppercase">
            04 — Contact
          </p>
        </Reveal>
        <AnimatedText
          text="Let's build *something* together."
          className="mt-6 max-w-3xl font-serif text-5xl leading-[1.05] tracking-[-0.02em] md:text-7xl"
        />
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-md text-paper/50">
            I’m open to software engineering internships, opportunities, collaborations, 
            and conversations about technology. Feel free to reach out if you would like to discuss a project or opportunity.
          </p>
        </Reveal>

        <Reveal delay={0.25}>
          <Magnetic className="mt-12">
            <a
              href={`mailto:${person.email}`}
              className="group inline-flex items-center gap-4 border border-paper/30 px-8 py-4 font-mono text-sm tracking-[0.12em] transition-colors duration-300 hover:bg-paper hover:text-coal"
            >
              {person.email}
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-24 flex flex-col gap-6 border-t border-paper/15 pt-8 font-mono text-xs tracking-[0.1em] text-paper/40 uppercase md:flex-row md:items-center md:justify-between">
            <p>
              © {new Date().getFullYear()} {person.name}
            </p>
            <p>
              {person.location} — <LocalTime />
            </p>
            <div className="flex gap-7">
              {person.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
