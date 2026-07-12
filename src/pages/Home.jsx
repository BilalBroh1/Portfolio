import { useState } from "react";
import Preloader from "../components/Preloader.jsx";
import Hero from "../components/Hero.jsx";
import Work from "../components/Work.jsx";
import Now from "../components/Now.jsx";
import About from "../components/About.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  // Hero entrance waits for the preloader curtain to lift
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <main>
        <Hero ready={ready} />
        <Work />
        <Now />
        <About />
      </main>
      <Contact />
    </>
  );
}
