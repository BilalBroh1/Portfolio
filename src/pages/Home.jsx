import { useEffect } from "react";
import Preloader from "../components/Preloader";
import Work from "../components/Work";
import About from "../components/About";
import Hero from "../components/Hero";

export default function Home() {
  useEffect(() => {
    document.title = "Bilal Brohi | Software Engineering Student";
  }, []);
  return (
    <>
      <Preloader />
      <main className="wrap">
        <Hero />
        <Work />
        <About />
      </main>
    </>
  );
}
