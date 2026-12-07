import React, { useState, useEffect } from "react";
import { LogoMark } from "./Section";
import { FileIcon, MenuIcon, CloseIcon } from "./Icons";
import { CV_URL, CV_FILENAME, SOCIAL } from "../data/links";
import { scrollBehavior } from "../utils/scroll";

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "teaching", label: "Teaching" },
  { id: "media", label: "Media" },
  { id: "credentials", label: "Credentials" },
];

const SPY_IDS = ["home", ...SECTIONS.map((s) => s.id), "contact"];

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy. rootMargin pulls the detection line below the sticky nav and
  // up from the bottom, so the "current" section is the one filling the view.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-80px 0px -55% 0px", threshold: [0.1, 0.5] }
    );
    SPY_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const goTo = (id) => (event) => {
    event.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    window.history.replaceState(null, "", id === "home" ? "/" : `#${id}`);
  };

  return (
    <header className={`site-header${scrolled || open ? " is-scrolled" : ""}`}>
      <nav aria-label="Primary" className="nav container">
        <a href="#home" className="nav__brand" onClick={goTo("home")}>
          <LogoMark />
          <span className="nav__brand-text">
            <span className="nav__name">Yassin Abdulmahdi</span>
            <span className="nav__role">AI Engineer</span>
          </span>
        </a>

        <button
          type="button"
          className="nav__toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>

        <div id="nav-menu" className={`nav__menu${open ? " is-open" : ""}`}>
          <div className="nav__links">
            {SECTIONS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={goTo(id)}
                className={`nav-link${active === id ? " is-active" : ""}`}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
              </a>
            ))}
            <a className="nav-link" href={SOCIAL.medium} target="_blank" rel="noreferrer">
              Writing
            </a>
          </div>
          <div className="nav__actions">
            <a className="btn btn-ghost btn--sm" href={CV_URL} download={CV_FILENAME}>
              <FileIcon />
              Résumé
            </a>
            <a className="btn btn-accent btn--sm" href="#contact" onClick={goTo("contact")}>
              Hire me
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;
