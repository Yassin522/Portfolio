import besmart from "../Assets/images/logo-besmart.jpg";
import aspu from "../Assets/images/logo-aspu.png";
import truepositive from "../Assets/images/logo-truepositive.jpg";
import rachis from "../Assets/images/logo-rachis.jpg";

// Detailed rows. `logoOnWhite` puts transparent logos on a white tile.
// `metric.accent` colours the number violet.
export const ROLES = [
  {
    dates: "Feb 2026 – Present",
    location: "Riyadh, Saudi Arabia",
    role: "Lead AI Engineer",
    company: "BeSmart.ai",
    url: "https://besmart.ai/",
    logo: besmart,
    summary:
      "Lead a small engineering team shipping three generative AI SaaS products, owning each one from system design through production launch, plus deployment and infrastructure for all three.",
    products: [
      {
        name: "Lumad, bilingual content platform",
        text: "One idea becomes English and Arabic posts tailored to each social platform, with scheduling, AI images and a per-brand knowledge base.",
      },
      {
        name: "Synthetic data service",
        text: "Learns the patterns in a company's private data and generates realistic synthetic records teams can share and test with.",
      },
      {
        name: "No-code AI agent builder",
        text: "Companies build chat agents for any website that answer from their own documents (RAG over Qdrant) and use tools through MCP.",
      },
    ],
    tags: ["LLMs", "RAG", "Qdrant", "MCP", "FastAPI", "Railway", "Docker", "Coolify"],
  },
  {
    dates: "Oct 2025 – Present",
    location: "Damascus",
    role: "Teaching Assistant",
    company: "Al Sham Private University",
    url: "https://www.aspu.edu.sy/site/english/index.php",
    logo: aspu,
    logoOnWhite: true,
    summary:
      "Teach undergraduate Artificial Intelligence, Machine Learning, Information Retrieval and Multimedia, and author the coding labs and assignments that bridge theory to implementation.",
    metric: { value: "4", label: "courses taught" },
  },
  {
    dates: "Feb 2025 – Sep 2025",
    location: "Dubai · Remote",
    role: "Data Scientist",
    company: "TruePositive",
    url: "https://www.linkedin.com/company/truepositive-tech/",
    logo: truepositive,
    summary:
      "Churn-driver EDA and Drip, RFM, growth and geo analyses for MTN Congo, a unified customer view across subscriber, bundle and revenue data, real-time KPI dashboards, and a social network analysis pipeline migrated from PySpark to DuckDB.",
    tags: ["PySpark", "DuckDB", "Superset", "LLMs"],
    metric: { value: "90%", label: "faster graph pipeline", accent: true },
  },
  {
    dates: "Oct 2024 – Mar 2025",
    location: "Malaysia · Remote",
    role: "R&D Engineer",
    company: "Rachis Systems",
    url: "https://rachis.co/",
    logo: rachis,
    summary:
      "Built a federated learning framework with adaptive differential privacy and client clustering, improved an iris recognition system, and applied meta-learning to vehicle routing with time windows.",
    metric: { value: "98.7%", label: "accuracy with private federated training" },
  },
];

export const EARLIER_ROLES = [
  { dates: "May 2024 – Aug 2024", role: "Data Engineer", detail: "Seventh Generation Tech · scraping pipelines for IRANK" },
  { dates: "Feb 2023 – Apr 2024", role: "Data Science Intern", detail: "SHAI For AI · data analysis and statistical modeling" },
  { dates: "May 2023 – Dec 2023", role: "Data Scientist, Volunteer", detail: "Omdena · Alzheimer's detection and a transit chatbot" },
];
