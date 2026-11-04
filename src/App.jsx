import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import TechStack from "./components/TechStack";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Leadership from "./components/Leadership";
import Impact from "./components/Impact";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import useScroll from "./hooks/useScroll";

export default function App() {
  const { scrolledPast, activeSection } = useScroll();

  return (
    <>
      <Navbar activeSection={activeSection} />

      <main>
        <Hero />
        <About />
        <Education />
        <TechStack />
        <Experience />
        <Projects />
        <Leadership />
        <Impact />
        <Achievements />
        <Contact />
      </main>

      <Footer />

      <button
        className={`back-to-top${scrolledPast ? " visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        ↑
      </button>
    </>
  );
}
