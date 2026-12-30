import { useEffect, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import { projects } from "../data/content";
import Demo from "../components/Demo";
import ModelViewer from "../components/ModelViewer";

export default function ProjectPage() {
  const { slug } = useParams();
  const [display, setDisplay] = useState(null);
  const { state } = useLocation();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  useEffect(() => {
    if (project) document.title = project.title + " | Bilal Brohi";
  }, [project]);
  if (!project) return <Navigate to="/" replace />;
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="wrap project" key={slug}>
      <Link
        to={state?.fromSelectedWork ? "/#work" : "/#more"}
        state={{ selected: slug }}
      >
        ← {state?.fromSelectedWork ? "Selected work" : "All projects"}
      </Link>
      <div className="intro">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className="tools">
          <a href="#demo">Try demo ↓</a>
          <a href="#video" className="play">
            {project.videos.length > 1 ? "Watch videos" : "Watch video"}
          </a>
          {project.github && (
            <a
              className="external"
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              Code
            </a>
          )}
        </div>
      </div>
      <section className="split section" id="demo">
        <div>
          <h2 className="eyebrow">Interactive demo</h2>
          <p>{project.instruction}</p>
        </div>
        <article className="playground">
          <h3>{project.demo}</h3>
          <Demo slug={slug} displayRef={setDisplay} />
        </article>
      </section>
      {project.videos.map(({ title, description, src }, i) => (
        <section
          className="split section"
          id={i ? "video-" + (i + 1) : "video"}
          key={src}
        >
          <div>
            <h2 className="eyebrow">{title}</h2>
            <p>{description}</p>
          </div>
          <div className={project.photo ? "rig-media" : undefined}>
            {project.photo && (
              <img
                src={project.photo.src}
                alt={project.photo.alt}
                loading="lazy"
                width="1080"
                height="1440"
              />
            )}
            <video
              aria-label={project.title + " " + title}
              src={src}
              poster={src.replace(".mp4", ".webp")}
              controls
              playsInline
              preload="none"
            />
          </div>
        </section>
      ))}
      <section className="split section">
        <div>
          <h2 className="eyebrow">About the project</h2>
          <p>{project.tags.join(" · ")}</p>
          {slug === "so101" && (
            <ModelViewer
              name="SO-101 follower"
              poster="/models/so101.webp"
              source="https://github.com/TheRobotStudio/SO-ARM100/tree/main/Simulation/SO101"
            />
          )}
          {slug === "ddu" && display && (
            <ModelViewer
              display={display}
              name="296 GT3 replica"
              poster="/models/ddu.webp"
            />
          )}
        </div>
        <div className="prose">
          <h3>What it does</h3>
          <p>{project.overview}</p>
          <h3>{slug === "gridsite" ? "My contribution" : "How it works"}</h3>
          <p>{project.implementation}</p>
          <h3>{slug === "caddie" ? "Accessibility" : "Results"}</h3>
          <p>{project.result}</p>
        </div>
      </section>
      <Link className="next row" to={"/work/" + next.slug}>
        <small>Next project</small>
        {next.title} →
      </Link>
    </main>
  );
}
