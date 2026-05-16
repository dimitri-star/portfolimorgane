import CursorFollower from "./components/CursorFollower";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Projects from "./components/Projects";
import Statement from "./components/Statement";
import Skills from "./components/Skills";
import Contact from "./components/Contact";

export default function App() {
  return (
    <>
      <CursorFollower />
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Projects />
        <Statement />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
