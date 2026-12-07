import React from "react";
import RevealWrapper from "../RevealWrapper";
import { SectionHead } from "../Section";
import { ROLES, EARLIER_ROLES } from "../../data/experience";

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

function RoleRow({ r }) {
  const logo = (
    <img
      src={r.logo}
      alt={`${r.company} logo`}
      loading="lazy"
      className={r.logoOnWhite ? "role__logo-img--contain" : "role__logo"}
    />
  );
  const header = (
    <div className="role__head">
      {r.logoOnWhite ? <span className="role__logo role__logo--white">{logo}</span> : logo}
      <div className="role__title">
        <h3 className="role__name">{r.role}</h3>
        <a href={r.url} target="_blank" rel="noreferrer" className="role__company">
          {r.company}
        </a>
      </div>
    </div>
  );

  return (
    <RevealWrapper className="role row-hover">
      <article className="role__inner">
        <div className="role__when">
          <span className="role__dates">{r.dates}</span>
          <span className="role__where">{r.location}</span>
        </div>
        {r.products ? (
          <div className="role__body">
            {header}
            <p className="role__summary">{r.summary}</p>
            <div className="grid grid--220 gap-12">
              {r.products.map((p) => (
                <div key={p.name} className="product-tile">
                  <span className="product-tile__name">{p.name}</span>
                  <span className="product-tile__text">{p.text}</span>
                </div>
              ))}
            </div>
            <Tags items={r.tags} />
          </div>
        ) : (
          <div className="role__body role__body--split">
            <div className="role__main">
              {header}
              <p className="role__summary">{r.summary}</p>
              {r.tags && <Tags items={r.tags} />}
            </div>
            {r.metric && (
              <div className="role__metric">
                <span className={`role__metric-value${r.metric.accent ? " accent" : ""}`}>
                  {r.metric.value}
                </span>
                <span className="muted-14">{r.metric.label}</span>
              </div>
            )}
          </div>
        )}
      </article>
    </RevealWrapper>
  );
}

function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHead
          className="mb-head"
          kicker="02 / Experience"
          title="Where I've done the work."
          aside={
            <p className="section-head__aside">
              AI engineering, data science and research roles, most recent first.
            </p>
          }
        />
        <div className="roles">
          {ROLES.map((r) => (
            <RoleRow key={r.company} r={r} />
          ))}
          <div className="grid grid--300 earlier">
            {EARLIER_ROLES.map((r) => (
              <div key={r.role} className="earlier__item">
                <span className="earlier__dates">{r.dates}</span>
                <span className="earlier__role">{r.role}</span>
                <span className="earlier__detail">{r.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Experience;
