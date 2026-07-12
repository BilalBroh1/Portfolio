import { now } from "../data/content.js";
import Reveal from "./Reveal.jsx";
import AnimatedText from "./AnimatedText.jsx";
import NowIcon from "./NowIcon.jsx";

// Render a note string, turning **wrapped** text into bold
function renderNote(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={i} className="font-semibold text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}

export default function Now() {
  return (
    <section id="now" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.28em] text-muted uppercase">
          02 — Now
        </p>
      </Reveal>
      <AnimatedText
        text="Currently *working* on"
        className="mt-4 font-serif text-3xl tracking-[-0.02em] md:text-5xl"
      />

      <div className="mt-10 divide-y divide-line border-y border-line">
        {now.map((item, i) => (
          <Reveal key={item.title} delay={i * 0.08} y={20}>
            <div className="grid grid-cols-[3rem_1fr] items-center gap-x-4 gap-y-1 py-6 md:grid-cols-[3rem_9rem_1fr_1.2fr] md:gap-8">
              <NowIcon name={item.icon} className="row-span-3 h-11 w-11 md:row-span-1" />
              <span className="flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-muted uppercase">
                <span className="now-dot" />
                {item.status}
              </span>
              <h3 className="font-serif text-2xl tracking-[-0.01em]">{item.title}</h3>
              <div>
                <p className="text-sm leading-relaxed text-muted">{renderNote(item.note)}</p>
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-3 inline-flex items-center gap-2 border border-ink/25 px-4 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    Check it out
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
