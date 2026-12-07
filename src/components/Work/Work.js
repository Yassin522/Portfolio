import React, { Fragment } from "react";
import RevealWrapper from "../RevealWrapper";
import { SectionHead } from "../Section";
import { ArrowRightIcon, ArrowUpRightIcon } from "../Icons";
import { FEATURED, PROJECTS } from "../../data/work";
import { SOCIAL } from "../../data/links";

const PIPELINE_ROWS = [
  [{ label: "PDF invoices" }, { label: "Docling tables" }, { label: "LanceDB index" }],
  [{ label: "Llama-3", leadingArrow: true }, { label: "Grounded answer", accent: true }],
];

function PipelineDiagram() {
  return (
    <div
      className="pipeline"
      role="img"
      aria-label="Pipeline: PDF invoices to Docling to LanceDB to Llama-3 to a grounded answer"
    >
      {PIPELINE_ROWS.map((row, r) => (
        <div className="pipeline__row" key={r}>
          {row.map((node, i) => (
            <Fragment key={node.label}>
              {(i > 0 || node.leadingArrow) && (
                <span className="pipeline__arrow">
                  <ArrowRightIcon size={14} />
                </span>
              )}
              <span className={`pipeline__node${node.accent ? " pipeline__node--accent" : ""}`}>
                {node.label}
              </span>
            </Fragment>
          ))}
        </div>
      ))}
      <span className="pipeline__query">"What did we pay for item 14 in March?"</span>
    </div>
  );
}

function Tags({ items }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ p }) {
  return (
    <article className="card card--28 lift project-card">
      {p.image === "pipeline" ? (
        <PipelineDiagram />
      ) : (
        <img
          src={p.image}
          alt={p.alt}
          loading="lazy"
          className="project-card__img"
          style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined}
        />
      )}
      <div className="project-card__body">
        <span className="meta">{p.meta}</span>
        <h3 className="project-card__title">{p.title}</h3>
        <p className="project-card__text">{p.description}</p>
        <div className="project-card__links">
          {p.links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              className={`text-link${l.primary ? " text-link--accent" : ""}`}
            >
              {l.label}
              {l.primary && <ArrowUpRightIcon size={14} />}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function Work() {
  const f = FEATURED;
  return (
    <section id="work" className="section section--alt">
      <div className="container stack-24">
        <SectionHead
          className="mb-head-sm"
          kicker="03 / Selected work"
          title="From model to shipped product."
          aside={
            <a className="btn btn-ghost btn--md" href={SOCIAL.github} target="_blank" rel="noreferrer">
              All projects on GitHub
              <ArrowUpRightIcon />
            </a>
          }
        />

        <RevealWrapper>
          <article className="card card--32 lift featured">
            <div className="featured__media">
              <img src={f.image} alt={f.alt} loading="lazy" />
            </div>
            <div className="featured__body">
              <div className="badge-row">
                <span className="badge">{f.badge}</span>
                <span className="meta">{f.meta}</span>
              </div>
              <h3 className="featured__title">{f.title}</h3>
              <p className="body-lg">{f.description}</p>
              <Tags items={f.tags} />
              <div className="btn-row pt-6">
                <a className="btn btn-accent btn--md" href={f.primary.href} target="_blank" rel="noreferrer">
                  {f.primary.label}
                  <ArrowUpRightIcon />
                </a>
                <a className="btn btn-ghost btn--md" href={f.secondary.href} target="_blank" rel="noreferrer">
                  {f.secondary.label}
                </a>
              </div>
            </div>
          </article>
        </RevealWrapper>

        <div className="grid grid--440 gap-24">
          {PROJECTS.map((p, i) => (
            <RevealWrapper key={p.title} delay={i * 0.06} className="fill">
              <ProjectCard p={p} />
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Work;
