import { person } from "../data/content";
export default function Contact() {
  return (
    <footer id="contact" className="wrap row section">
      <div>
        <h2 className="eyebrow">Get in touch</h2>
        <a className="email external" href={"mailto:" + person.email}>
          {person.email}
        </a>
      </div>
      <div className="tools">
        <a className="external" href={person.github}>
          GitHub
        </a>
        <a className="external" href={person.linkedin}>
          LinkedIn
        </a>
        <a
          className="external"
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Résumé
        </a>
      </div>
    </footer>
  );
}
