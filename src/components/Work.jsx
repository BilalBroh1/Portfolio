import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { projects } from "../data/content";
import Demo from "./Demo";
const featured = projects.filter((p) => p.featured);

function ProjectIcon({ slug }) {
  const paths = {
    folio: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h4",
    pulse: "M2 12h5l3-9 4 18 3-9h5",
    relay: "M3 7h17l-4-4m4 4-4 4M21 17H4l4-4m-4 4 4 4",
    ldm2im: "M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5M12 12v10",
    so101:
      "M2 21h10M5 21v-4h4v4M6 17 3 8l2-2 10-3 2 2 1 5M9 17 6 9l8-3 1 5M14 15l1-4 5-1 2 3",
    ddu: "M2 6Q12 2 22 6V17L20 20H4L2 17ZM6 9H18V17H6ZM9 6.5H15",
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
              <Link
                className="play"
                to={path + "#video"}
                state={{ fromSelectedWork: true }}
              >
                {project.videos.length > 1 ? "Videos" : "Video"}
              </Link>
              <Link
                className="details-link"
                to={path}
                state={{ fromSelectedWork: true }}
              >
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
      <section id="more" className="section" aria-labelledby="all-projects">
        <h2 id="all-projects" className="eyebrow">
          All projects
        </h2>
        <div className="more-grid">
          {projects.map((p) => (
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
