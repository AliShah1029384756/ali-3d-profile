import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "./work.css";

type CaseStudy = {
  title: string;
  category: string;
  status: string;
  summary: string;
  context: string;
  contribution: string;
  highlights: string[];
  stack: string[];
  verification: string[];
  links: { label: string; url: string }[];
};

const caseStudies: Record<string, CaseStudy> = {
  autismart: {
    title: "AutiSmart",
    category: "Healthcare technology · Collaborative team FYP",
    status: "Academic assistive prototype",
    summary:
      "A team-built assistive platform exploring caregiver and child workflows, structured assessments, progress tracking, and AI-assisted content/activity support.",
    context:
      "Developed as a FAST-NUCES final-year team project. The product direction focuses on organizing support workflows around children and caregivers. It is an academic software prototype, not a clinically validated medical product.",
    contribution:
      "My documented role was Full-Stack Development & AI Integration. This was collaborative work; I do not claim sole authorship of the platform, backend, or model work.",
    highlights: [
      "Caregiver, expert, and administrator workflow structure.",
      "Child-profile, assessment, progress, and report-related modules.",
      "AI-assisted content and activity-support workflows within the team project.",
      "Documented individual contribution: Full-Stack Development & AI Integration.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Groq API", "JWT"],
    verification: [
      "Repository, README, source structure, and project documentation have been reviewed.",
      "Live end-to-end behavior, full authorization/ownership coverage, runtime security, and deployment reliability are not certified by the source review.",
      "The linked browser preview is a standalone sample-data experience, not a connected production backend.",
      "The project is not clinically validated and must not be presented as a diagnosis or treatment system.",
    ],
    links: [
      { label: "Team repository", url: "https://github.com/AliShah1029384756/Fyp-Autismart" },
      { label: "Sample-data preview", url: "https://alishah1029384756.github.io/AliShah1029384756/demos/autismart/" },
      { label: "Original project case study", url: "https://alishah1029384756.github.io/AliShah1029384756/projects/autismart.html" },
    ],
  },
  "personal-ai-agent": {
    title: "Personal AI Agent",
    category: "AI integration · Tool-using CLI prototype",
    status: "Personal prototype · runtime validation pending",
    summary:
      "A command-line assistant built around a LangGraph ReAct agent and a Groq-hosted language model. It routes requests to focused tools and keeps conversation state in memory for a session.",
    context:
      "The project explores how an LLM can select and use small utilities through a tool-oriented agent loop. It is a developer-productivity prototype rather than a hosted consumer application.",
    contribution:
      "Maintained as a personal software project. This page describes source-confirmed architecture and capabilities; runtime compatibility and commit-level authorship have not been independently audited.",
    highlights: [
      "LangGraph ReAct agent configured with a Groq chat model.",
      "DuckDuckGo and Wikipedia search tools.",
      "AST-based calculator and a date/time utility configured for Asia/Karachi.",
      "Restricted Python snippet execution and in-memory LangGraph MemorySaver checkpointing.",
    ],
    stack: ["Python", "LangGraph", "Groq", "DuckDuckGo Search", "Wikipedia", "Rich"],
    verification: [
      "The repository source and project record have been inspected.",
      "Current external model availability, dependency compatibility, and runtime behavior remain unverified.",
      "The restricted Python runner is not a security sandbox guarantee; it must not be described as safe for untrusted code.",
      "Conversation checkpointing is in-memory and scoped to the running session.",
    ],
    links: [
      { label: "Public repository", url: "https://github.com/AliShah1029384756/personal-ai-agent" },
    ],
  },
  visionspeak: {
    title: "VisionSpeak",
    category: "Computer vision · Desktop prototype",
    status: "Personal project · hardware QA pending",
    summary:
      "A Windows/Streamlit prototype that identifies selected everyday objects from a webcam feed and announces object names through English or Urdu speech.",
    context:
      "The project explores an accessibility-oriented interaction loop that combines live camera input, object detection, visual labels, and voice feedback. Its intended runtime is a Windows computer with a webcam, speakers, and the required local model/voice environment.",
    contribution:
      "Personal, independently developed application. Repository evidence supports creator attribution; this case study does not claim runtime or hardware validation.",
    highlights: [
      "Streamlit dashboard with webcam start/stop controls.",
      "YOLO11n inference configured for CPU, adjustable confidence, bounding boxes, and filtered object labels.",
      "English/Urdu language selection, automatic speech toggle, and voice status/error feedback.",
      "Urdu speech output depends on an installed compatible Windows Urdu voice.",
    ],
    stack: ["Python", "Streamlit", "OpenCV", "YOLO11n", "pyttsx3"],
    verification: [
      "Source-level review is complete; no Windows runtime, webcam, speaker, or installed Urdu speech environment was exercised.",
      "The browser preview is illustrative only and does not run the original YOLO model or Windows speech engine.",
      "Runtime, hardware compatibility, latency, and accessibility evaluation remain outstanding.",
    ],
    links: [
      { label: "Personal repository", url: "https://github.com/AliShah1029384756/VisionSpeak" },
      { label: "Illustrative browser preview", url: "https://alishah1029384756.github.io/AliShah1029384756/demos/visionspeak/" },
    ],
  },
  "spanish-seekho": {
    title: "Spanish Seekho",
    category: "EdTech · Independent learning product",
    status: "Live product · GitHub Pages",
    summary:
      "A Roman Urdu-first Spanish-learning platform designed to make Spanish learning more accessible to Pakistani learners, with A1–C2 learning pathways and Urdu/English interface support.",
    context:
      "The product focuses on contemporary Spanish from Spain (Castilian), simple Roman Urdu explanations, Urdu pronunciation support, browser-based practice, and local learner progress. Its core learning experience is free and does not require a paid API.",
    contribution:
      "Personal, independently maintained educational web platform. The repository and project direction support owner attribution.",
    highlights: [
      "Six learning pathways labelled A1 through C2, with Roman Urdu as the default explanation language.",
      "Urdu-script and English support where available, plus Urdu pronunciation guidance.",
      "Browser-based practice, local progress storage, and es-ES speech support.",
      "Free core learning without a mandatory learner account or paid API.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage", "Web Speech API", "PWA Service Worker"],
    verification: [
      "Repository inventory and source-level project audit are complete.",
      "A1–C2 labels describe the project's learning pathways; they are not official CEFR accreditation or certification.",
      "Live/device, pedagogical, accessibility, and offline behavior require separate QA.",
    ],
    links: [
      { label: "Open live product", url: "https://alishah1029384756.github.io/Spanish-Seekho/" },
      { label: "Public repository", url: "https://github.com/AliShah1029384756/Spanish-Seekho" },
    ],
  },
  "arcade-lab": {
    title: "Arcade Lab",
    category: "Interactive web games · Independent product",
    status: "Live product · GitHub Pages",
    summary:
      "A free static browser arcade containing 28 standalone games for quick solo and same-device multiplayer play.",
    context:
      "Arcade Lab is organized as a parent hub with individual game experiences. It is designed for mobile-first, low-friction play without accounts, downloads, or a paid backend.",
    contribution:
      "Personal project maintained in the user's GitHub account. The parent hub and its 28 game folders are one repository with distinct child experiences, not 28 separate repositories.",
    highlights: [
      "28 actual standalone game directories in the repository.",
      "A mix of solo, CPU-opponent, and same-device multiplayer experiences.",
      "Static HTML/CSS/JavaScript delivery through GitHub Pages.",
      "Local score/settings storage where implemented; no mandatory account or paid backend.",
    ],
    stack: ["HTML", "CSS", "JavaScript", "localStorage", "GitHub Pages"],
    verification: [
      "The repository and game collection have been source-audited; the user has confirmed basic operation at collection level.",
      "This is not a formal per-game cross-browser, device, accessibility, or performance certification.",
      "Bubble Blast is adapted from MIT-licensed upstream code; the upstream attribution and license notice must remain preserved.",
    ],
    links: [
      { label: "Open live arcade", url: "https://alishah1029384756.github.io/Arcade-Lab/" },
      { label: "Public repository", url: "https://github.com/AliShah1029384756/Arcade-Lab" },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) return { title: "Project case study | Beyond the Screen" };

  const description = study.summary;
  return {
    title: `${study.title} | Project Case Study`,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: `${study.title} | Syed Muhammad Ali Naqvi`,
      description,
      url: `/work/${slug}`,
      siteName: "Beyond the Screen",
      locale: "en_US",
      type: "article",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${study.title} project case study` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${study.title} | Project Case Study`,
      description,
      images: ["/opengraph-image"],
    },
    robots: { index: true, follow: true },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = caseStudies[slug];
  if (!study) notFound();

  return (
    <main className="work-page">
      <div className="work-toolbar">
        <a href="/" className="work-back">← Back to portfolio</a>
        <a href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer" className="work-profile">GitHub profile ↗</a>
      </div>
      <article className="work-document">
        <header className="work-hero">
          <p className="work-eyebrow">{study.category}</p>
          <p className="work-status">{study.status}</p>
          <h1>{study.title}</h1>
          <p className="work-summary">{study.summary}</p>
          <div className="work-actions">
            {study.links.map((link) => (
              <a href={link.url} key={link.url} target="_blank" rel="noreferrer">
                {link.label} ↗
              </a>
            ))}
          </div>
        </header>

        <div className="work-content-grid">
          <section className="work-panel">
            <h2>Context</h2>
            <p>{study.context}</p>
          </section>
          <section className="work-panel">
            <h2>Contribution &amp; scope</h2>
            <p>{study.contribution}</p>
          </section>
        </div>

        <section className="work-section">
          <h2>Technical highlights</h2>
          <ul>{study.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <section className="work-section">
          <h2>Technology</h2>
          <div className="work-stack">
            {study.stack.map((item) => <span key={item}>{item}</span>)}
          </div>
        </section>

        <section className="work-section work-verification">
          <h2>Verification boundaries</h2>
          <ul>{study.verification.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>

        <footer className="work-footer">
          <a href="/">← Return to ALI — Beyond the Screen</a>
          <span>Syed Muhammad Ali Naqvi</span>
        </footer>
      </article>
    </main>
  );
}
