import React from "react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Teaching from "./components/Teaching/Teaching";
import Media from "./components/Media/Media";
import Credentials from "./components/Credentials/Credentials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer";
import HashRedirect from "./components/HashRedirect";

// The whole portfolio is one scrolling page. The old per-page routes are kept
// only so existing links (/project, /about, ...) still resolve; they redirect
// to the matching anchor rather than rendering a separate screen.
function OnePage() {
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Work />
      <Teaching />
      <Media />
      <Credentials />
      <Contact />
    </main>
  );
}

const LEGACY_ROUTES = {
  "/about": "about",
  "/project": "work",
  "/projects": "work",
  "/experience": "experience",
  "/credentials": "credentials",
  "/resume": "contact",
  "/contact": "contact",
};

function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <HashRedirect />
      <div id="main-content">
        <Routes>
          <Route path="/" element={<OnePage />} />
          {Object.entries(LEGACY_ROUTES).map(([path, id]) => (
            <Route key={path} path={path} element={<Navigate to={`/#${id}`} replace />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
