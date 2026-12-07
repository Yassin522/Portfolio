import React from "react";
import graduation from "../../Assets/images/graduation.jpg";
import RevealWrapper from "../RevealWrapper";
import { SparkleIcon, NetworkIcon, ServerIcon, DatabaseIcon } from "../Icons";

const SKILLS = [
  {
    icon: SparkleIcon,
    title: "Generative AI & LLMs",
    items: ["RAG", "Llama-3", "LangChain", "LlamaIndex", "AutoGen", "Agent orchestration", "MCP tools", "Prompt engineering"],
  },
  {
    icon: NetworkIcon,
    title: "ML Frameworks",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Pandas", "NumPy"],
  },
  {
    icon: ServerIcon,
    title: "Backend & Deployment",
    items: ["Python", "FastAPI", "Django", "REST APIs", "Multi-tenant", "Docker", "CI/CD", "Railway", "Coolify"],
  },
  {
    icon: DatabaseIcon,
    title: "Data & Storage",
    items: ["SQL", "Qdrant", "LanceDB", "DuckDB", "PySpark", "ETL pipelines", "Web scraping"],
  },
];

function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container stack-xl">
        <div className="split split--center">
          <RevealWrapper className="stack-24">
            <span className="kicker">01 / About</span>
            <h2 className="h2">From architecture to production, end to end.</h2>
            <p className="body-lg">
              At <strong>BeSmart.ai</strong> I lead a small engineering team shipping generative
              AI SaaS products: RAG pipelines, no-code agent platforms and multi-tenant
              architecture. I own the full path from model selection and retrieval design
              through the API layer, containerization and release.
            </p>
            <p className="body-lg">
              My background spans applied research and large-scale data engineering, including{" "}
              <strong>multi-million-record telecom data</strong>, and I teach AI, Machine
              Learning and Information Retrieval at Al Sham Private University in Damascus.
            </p>
            <p className="about__quote">"Strive to build things that make a difference."</p>
          </RevealWrapper>
          <RevealWrapper delay={0.1}>
            <figure className="photo-figure">
              <img
                src={graduation}
                alt="Yassin at his graduation from Damascus University"
                loading="lazy"
                className="about__photo"
              />
              <figcaption className="photo-caption">B.Eng. in AI, Damascus University</figcaption>
            </figure>
          </RevealWrapper>
        </div>

        <div className="stack-24">
          <div className="subhead">
            <h3 className="h3">What I work with</h3>
            <span className="muted-14">Grouped by what it is used for</span>
          </div>
          <div className="grid grid--260">
            {SKILLS.map(({ icon: IconCmp, title, items }, i) => (
              <RevealWrapper key={title} delay={i * 0.06} className="fill">
                <div className="card lift skill-card">
                  <div className="skill-card__top">
                    <span className="icon-tile">
                      <IconCmp size={22} />
                    </span>
                    <span className="skill-card__num">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h4 className="h4">{title}</h4>
                  <ul className="chips" aria-label={`${title} skills`}>
                    {items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
