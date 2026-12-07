import React from "react";
import portrait from "../../Assets/images/portrait.jpg";
import besmartLogo from "../../Assets/images/logo-besmart.jpg";
import { ArrowRightIcon, GithubIcon, LinkedinIcon } from "../Icons";
import RevealWrapper from "../RevealWrapper";
import { SOCIAL } from "../../data/links";

const STATS = [
  { value: "4+", label: "Years building AI systems" },
  { value: "3", label: "AI products shipped to production" },
  { value: "4", label: "University AI courses taught" },
];

const WORKED_WITH = [
  "BeSmart.ai",
  "TruePositive",
  "Rachis Systems",
  "Al Sham Private University",
  "Omdena",
];

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero__grid-bg" aria-hidden="true" />
      <div className="container hero__layout">
        <div className="hero__copy">
          <span className="status-pill">
            <span className="status-pill__dot" />
            Open to AI engineering roles
          </span>
          <h1 className="h1">
            I build AI products that <span className="accent">ship</span>, not demos.
          </h1>
          <p className="hero__intro">
            I'm <strong>Yassin Abdulmahdi</strong>, an AI engineer who takes LLM systems all
            the way to production: RAG, agent platforms and multi-tenant AI SaaS, from model
            selection and retrieval design to the API layer, containers and release.
            Currently leading AI product delivery at BeSmart.ai in Riyadh.
          </p>
          <div className="btn-row">
            <a className="btn btn-accent btn--lg" href="#work">
              View selected work
              <ArrowRightIcon size={18} />
            </a>
            <a className="btn btn-ghost btn--lg" href="#contact">
              Get in touch
            </a>
            <a className="btn btn-ghost btn--icon" href={SOCIAL.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <GithubIcon size={20} />
            </a>
            <a className="btn btn-ghost btn--icon" href={SOCIAL.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <LinkedinIcon size={19} />
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="glow hero__glow" aria-hidden="true" />
          <div className="hero__frame">
            <img
              className="hero__portrait"
              src={portrait}
              alt="Portrait of Yassin Abdulmahdi"
              fetchpriority="high"
            />
            <div className="now-card">
              <img src={besmartLogo} alt="BeSmart.ai logo" className="now-card__logo" />
              <div className="now-card__text">
                <span className="now-card__label">Now</span>
                <span className="now-card__title">Lead AI Engineer at BeSmart.ai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <RevealWrapper className="container hero__proof">
        <dl className="stats">
          {STATS.map((s) => (
            <div className="stat" key={s.label}>
              <dt className="stat__label">{s.label}</dt>
              <dd className="stat__value">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="worked-with">
          <span className="mono-label">Worked with</span>
          {WORKED_WITH.map((name) => (
            <span key={name} className="worked-with__name">
              {name}
            </span>
          ))}
        </div>
      </RevealWrapper>
    </section>
  );
}

export default Hero;
