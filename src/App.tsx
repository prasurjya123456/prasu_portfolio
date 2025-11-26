// src/App.tsx
import { useState } from "react";
import "./App.css";
import "./index.css";
import { LoadingScreen } from "./components/loadingscreen";
import { Navbar } from "./components/navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/home";
import { About } from "./components/sections/about";
import { Projects } from "./components/sections/projects";
import ContactForm from "./components/contact";

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}

      <div
        className={`transition-opacity duration-700 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundColor: "#f0f2f5b5", // 👈 unified off-white background
          color: "#111",              // darker text for contrast
        }}
      >
        <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
        <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

        {/* Fullscreen Sections */}
        <section id="home" style={{ minHeight: "100vh" }}>
          <Home />
        </section>

        <section id="about" style={{ minHeight: "100vh" }}>
          <About />
        </section>

        <section id="projects" style={{ minHeight: "100vh" }}>
          <Projects />
        </section>

        <section id="contact" style={{ minHeight: "100vh" }}>
          <ContactForm />
        </section>
      </div>
    </>
  );
}

export default App;
