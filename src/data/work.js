import fluentflow from "../Assets/images/proj-fluentflow.jpg";
import sketchy from "../Assets/images/proj-sketchy.jpg";
import jigsaw from "../Assets/images/proj-jigsaw-wide.jpg";
import lumad from "../Assets/images/proj-lumad.jpg";

export const FEATURED = {
  title: "FluentFlow",
  badge: "Featured · Published",
  meta: "AI · Computer Vision · 2024",
  image: fluentflow,
  alt: "FluentFlow illustration of a speaker evaluated in front of an audience",
  description:
    "An AI public speaking coach, built as my bachelor's project. It analyzes body language, voice delivery and the coherence of what you say, then gives AI-driven feedback on each.",
  tags: ["MediaPipe", "PyTorch", "Librosa", "spaCy", "XGBoost", "Flutter", "Django"],
  primary: {
    label: "Watch the demo",
    href: "https://drive.google.com/file/d/1QMHhLBDc0VJzFy7Cy1K0D_bvz1YaYUG-/view?usp=sharing",
  },
  secondary: { label: "Source code", href: "https://github.com/Yassin522/Fluent-Flow" },
};

// `image` is either an imported picture or the string "pipeline", which
// renders the HTML diagram instead.
export const PROJECTS = [
  {
    title: "lumad.ai",
    meta: "Generative AI · SaaS · with BeSmart.ai · 2026",
    image: lumad,
    alt: "The lumad.ai landing page: one brief in, platform-perfect posts out, in Arabic and English",
    imagePosition: "0% 0%",
    description:
      "Built with the BeSmart.ai team: one brief becomes on-brand, platform-optimized posts in native Arabic and English for LinkedIn, Facebook, Instagram, X, TikTok and Threads, then scheduled and published from one platform.",
    links: [{ label: "Live site", href: "https://www.lumad.ai", primary: true }],
  },
  {
    title: "Sketchy",
    meta: "Machine Learning · 2023 · Published",
    image: sketchy,
    alt: "A child holding a tablet with a drawing made in Sketchy",
    description:
      "A drawing coach for children that predicts what they are sketching, guides them and suggests completions in real time, using neural networks, KNN and RNNs.",
    links: [
      { label: "Live app", href: "https://sketchy-ten.vercel.app/", primary: true },
      { label: "GitHub", href: "https://github.com/Yassin522/Sketchy" },
    ],
  },
  {
    title: "Jigsaw Genius",
    meta: "Computer Vision · 2023",
    image: jigsaw,
    alt: "Jigsaw Genius puzzle logo",
    description:
      "Solves jigsaw and grid puzzles from a photo in real time with Python and OpenCV, with optional hint images for harder puzzles.",
    links: [
      {
        label: "Demo",
        href: "https://www.linkedin.com/posts/yassin-abdulmahdi_computervision-jigsaw-opencv-activity-7144589745954742272-UhvE",
        primary: true,
      },
      { label: "GitHub", href: "https://github.com/Yassin522/jigsaw-genius" },
    ],
  },
  {
    title: "Invoice Line-Item RAG",
    meta: "RAG · Document AI",
    image: "pipeline",
    description:
      "An end-to-end ETL and RAG pipeline that pulls line items out of unstructured PDF invoices with Docling, indexes them in LanceDB, and lets people ask about them in plain language through Llama-3.",
    links: [
      // TODO: replace with the repository URL once it is public.
      { label: "GitHub", href: "https://github.com/Yassin522", primary: true },
    ],
  },
];
