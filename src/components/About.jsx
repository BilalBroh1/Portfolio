import Now from "./Now";

export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="eyebrow">About me</h2>
      <div className="about-content">
        <div className="prose">
          <h3>Curious by nature, engineer by training.</h3>
          <p>
            I’m Bilal, a software engineering student at Ontario Tech
            University. I like working on both sides of an application, from the
            database transaction that keeps a payment consistent to the screen
            that tells someone it went through.
          </p>
          <p>
            As a freelance developer, I built ten responsive websites and
            supported twelve clients. I also worked on the quote flow at Solar
            Autoglass. Outside of software, I experiment with electronics,
            embedded systems and 3D design in Fusion 360.
          </p>
        </div>
        <dl>
          {Object.entries({
            Education: "B.Eng. in Software Engineering, expected April 2027",
            Location: "Toronto, Canada",
            Focus: "Full-stack development, machine learning and automation",
            Toolkit:
              "TypeScript, React, Python, FastAPI, PostgreSQL, Redis, Docker and PyTorch",
          }).map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <Now />
        </dl>
      </div>
    </section>
  );
}
