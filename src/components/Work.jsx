import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/content";
import Demo from "./Demo";
const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

function ProjectIcon({ slug }) {
  const paths = {
    gridsite: "M2 19h20M2 13l5-6 5 6 4-9 6 5M2 16l6-5 5 5 5-7 4 4",
    caddie: "M10 18V2l10 4-10 4M6 15c-7 2-4 6 5 6s13-4 4-6",
    "digit-reader": "M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5M8 8h8l-5 9",
    "battery-pack-soh": "M2 6h17v12H2zM22 10v4M6 10v4m4-4v4m4-4v4",
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="26"
      height="26"
      strokeWidth="1.5"
      stroke="currentColor"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d={paths[slug]} />
    </svg>
  );
}

export default function Work() {
  const { state } = useLocation();
  const [project, select] = useState(
    () => featured.find((p) => p.slug === state?.selected) ?? featured[1],
  );
  const path = "/work/" + project.slug;
  return (
    <>
      <section className="split" id="work" aria-label="Selected work">
        <div className="picker">
          <h2 className="eyebrow">Selected work</h2>
          {featured.map((p) => (
            <button
              key={p.slug}
              aria-pressed={p === project}
              onClick={() => select(p)}
            >
              <span>
                {p.title}
                <small>{p.type}</small>
              </span>
            </button>
          ))}
        </div>
        <article className="playground">
          <div className="row">
            <h3>{project.demo}</h3>
            <div className="tools">
              <Link className="play" to={path + "#video"}>
                {project.videos.length > 1 ? "Videos" : "Video"}
              </Link>
              <Link className="details-link" to={path}>
                View project →
              </Link>
            </div>
          </div>
          <Demo key={project.slug} slug={project.slug} />
          <div className="stack">
            {project.demoLabel ?? "Simulation"} · {project.tags.join(" · ")}
          </div>
        </article>
      </section>
      <section id="more" className="section">
        <h2 className="eyebrow">More projects</h2>
        <div className="more-grid">
          {more.map((p) => (
            <Link key={p.slug} to={"/work/" + p.slug}>
              <ProjectIcon slug={p.slug} />
              <div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
              </div>
              <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
