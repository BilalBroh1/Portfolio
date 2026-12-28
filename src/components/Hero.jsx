import { person } from "../data/content";

export default function Hero() {
  return (
    <div className="intro">
      <h1>{person.name}</h1>
      <p>Software engineering student in Toronto.</p>
    </div>
  );
}
