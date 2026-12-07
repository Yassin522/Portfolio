import React from "react";
import { LogoMark } from "./Section";
import { SOCIAL } from "../data/links";

const LINKS = [
  { label: "GitHub", href: SOCIAL.github },
  { label: "LinkedIn", href: SOCIAL.linkedin },
  { label: "Kaggle", href: SOCIAL.kaggle },
  { label: "Medium", href: SOCIAL.medium },
];

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer">
        <div className="footer__brand">
          <LogoMark small />
          <span className="footer__copy">
            © {new Date().getFullYear()} Yassin Abdulmahdi · AI Engineer &amp; Data Scientist ·
            Damascus, Syria
          </span>
        </div>
        <nav aria-label="Social" className="footer__links">
          {LINKS.map((l) => (
            <a key={l.label} className="nav-link" href={l.href} target="_blank" rel="noreferrer">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
