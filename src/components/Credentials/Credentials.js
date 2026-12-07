import React from "react";
import RevealWrapper from "../RevealWrapper";
import { SectionHead } from "../Section";
import { GradCapIcon } from "../Icons";

const CERTS = [
  { title: "Retrieval Augmented Generation (RAG)", issuer: "Coursera · Sep 2025", id: "RABTMOMHZTG3" },
  {
    title: "Machine Learning Engineering for Production (MLOps)",
    issuer: "Coursera specialization · Mar 2023",
    id: "8SM44XGLR767",
  },
  { title: "Machine Learning Specialization", issuer: "Coursera · Dec 2022", id: "9WYG8XSF3HZF" },
  { title: "Data Science Training Program", issuer: "SHAI For AI · 2023 – 2024" },
];

function Credentials() {
  return (
    <section id="credentials" className="section section--alt">
      <div className="container stack-cred">
        <SectionHead kicker="06 / Credentials" title="Education & certifications." />
        <div className="cred">
          <RevealWrapper className="edu-card">
            <div className="edu-card__top">
              <span className="edu-card__label">Education</span>
              <GradCapIcon size={28} />
            </div>
            <div className="edu-card__body">
              <h3 className="edu-card__title">
                B.Eng. Information Technology Engineering, Artificial Intelligence
              </h3>
              <span className="edu-card__school">Damascus University · 2019 – 2024</span>
              <span className="edu-card__detail">
                Advanced ML, Computer Vision, NLP, Data Structures &amp; Algorithms. Graduation
                project: FluentFlow.
              </span>
            </div>
          </RevealWrapper>
          <RevealWrapper delay={0.1} className="cert-list-wrap">
            <ol className="cert-list">
              {CERTS.map((c, i) => (
                <li key={c.title} className="cert">
                  <span className="cert__num">{String(i + 1).padStart(2, "0")}</span>
                  <div className="cert__main">
                    <span className="cert__title">{c.title}</span>
                    <span className="cert__issuer">{c.issuer}</span>
                  </div>
                  {c.id && <span className="cert__id">ID {c.id}</span>}
                </li>
              ))}
            </ol>
          </RevealWrapper>
        </div>
      </div>
    </section>
  );
}

export default Credentials;
