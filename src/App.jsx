import Navbar from "./components/Navbar";
import Home from "./sections/Home";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import "./App.css";

function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Navbar />

      <main className="w-full">
        <Home />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Contact />
      </main>

      <footer className="on-dark border-t border-white/10 bg-ink py-8 text-center text-sm text-white/60">
        <div className="section-container">
          © {new Date().getFullYear()} Sanika Meshram. Built with React and
          Tailwind CSS.
        </div>
      </footer>
    </div>
  );
}

export default App;
