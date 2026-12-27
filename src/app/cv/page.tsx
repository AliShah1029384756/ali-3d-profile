import type { Metadata } from "next";
import PrintButton from "@/components/PrintButton";
import "./cv.css";

const cvUrl = "https://ali-3d-profile.vercel.app/cv";

export const metadata: Metadata = {
  title: "CV | Syed Muhammad Ali Naqvi",
  description:
    "Professional CV of Syed Muhammad Ali Naqvi — Full-Stack Software Engineer focused on healthcare, EdTech, AI integration, and Computer Science education.",
  alternates: { canonical: "/cv" },
  openGraph: {
    title: "CV | Syed Muhammad Ali Naqvi",
    description:
      "Full-Stack Software Engineer · Healthcare & EdTech · AI Integration · Computer Science Educator",
    url: cvUrl,
    siteName: "Beyond the Screen",
    locale: "en_US",
    type: "profile",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Syed Muhammad Ali Naqvi — Beyond the Screen" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "CV | Syed Muhammad Ali Naqvi",
    description: "Full-Stack Software Engineer · Healthcare & EdTech · AI Integration · Computer Science Educator",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
};

const engineeringProjects = [
  {
    name: "AutiSmart — Collaborative Team FYP",
    period: "FAST-NUCES · 2025–2026",
    detail:
      "Academic assistive-software prototype covering caregiver and child workflows, structured assessments, progress tracking, AI-assisted content, and rule-based activity recommendations.",
    contribution:
      "Documented contribution: Full-Stack Development & AI Integration. Collaborative team project; not a clinically validated diagnostic or treatment system.",
    links: [
      ["Case study", "/work/autismart"],
      ["Team repository", "https://github.com/AliShah1029384756/Fyp-Autismart"],
    ],
  },
  {
    name: "Personal AI Agent — Tool-Using CLI Prototype",
    period: "Personal software project",
    detail:
      "A LangGraph ReAct command-line assistant using a Groq-hosted language model, with search, calculator, date/time, and constrained Python tools plus in-memory session state.",
    contribution:
      "Personal prototype. Source inspection is complete; runtime compatibility, external-service availability, and security validation remain outstanding.",
    links: [
      ["Case study", "/work/personal-ai-agent"],
      ["Repository", "https://github.com/AliShah1029384756/personal-ai-agent"],
    ],
  },
  {
    name: "VisionSpeak — Computer Vision Desktop Prototype",
    period: "Personal software project",
    detail:
      "A Windows/Streamlit application using OpenCV and YOLO11n for webcam object detection with English/Urdu voice announcements.",
    contribution:
      "Personal independent project. Source review is complete; Windows, webcam, speaker, and Urdu voice runtime testing remain outstanding. The browser preview is illustrative only.",
    links: [
      ["Case study", "/work/visionspeak"],
      ["Repository", "https://github.com/AliShah1029384756/VisionSpeak"],
    ],
  },
];

const independentProjects = [
  {
    name: "Spanish Seekho",
    detail:
      "Personal Roman Urdu-first Spanish-learning platform with A1–C2 learning pathways, Urdu and English interface support, browser-based practice, and local progress. The level labels are learning pathways, not official CEFR accreditation.",
    links: [
      ["Case study", "/work/spanish-seekho"],
      ["Live product", "https://alishah1029384756.github.io/Spanish-Seekho/"],
      ["Repository", "https://github.com/AliShah1029384756/Spanish-Seekho"],
    ],
  },
  {
    name: "Arcade Lab",
    detail:
      "Personal free browser arcade with 28 standalone games built with HTML, CSS, and JavaScript. Designed for quick play without accounts, downloads, or a paid backend.",
    links: [
      ["Case study", "/work/arcade-lab"],
      ["Live product", "https://alishah1029384756.github.io/Arcade-Lab/"],
      ["Repository", "https://github.com/AliShah1029384756/Arcade-Lab"],
    ],
  },
];

export default function CVPage() {
  return (
    <main className="cv-page">
      <div className="cv-toolbar">
        <a href="/" className="cv-back-link">← Back to portfolio</a>
        <PrintButton />
      </div>

      <article className="cv-document">
        <header className="cv-header">
          <p className="cv-eyebrow">CURRICULUM VITAE</p>
          <h1>Syed Muhammad Ali Naqvi</h1>
          <p className="cv-role">
            Full-Stack Software Engineer · Healthcare &amp; EdTech · AI Integration · CS Educator
          </p>
          <div className="cv-contact">
            <a href="mailto:shahyed99@gmail.com">shahyed99@gmail.com</a>
            <a href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">GitHub</a>
            <a href="/">Portfolio</a>
          </div>
        </header>

        <section className="cv-section">
          <h2>Professional Summary</h2>
          <p>
            Computer Science graduate focused on building practical web applications,
            AI-assisted tools, and digital learning experiences. Project work spans
            full-stack application development, AI/LLM integration, computer vision,
            interactive web products, and healthcare/education workflows. Brings
            multi-year Computer Science teaching and student mentorship experience
            alongside hands-on software projects.
          </p>
        </section>

        <section className="cv-section">
          <h2>Technical Skills</h2>
          <div className="cv-skill-list">
            <p><strong>Full-stack &amp; web:</strong> HTML, CSS, JavaScript, React, Next.js, TypeScript, Node.js, Express, REST APIs.</p>
            <p><strong>Data &amp; persistence:</strong> MongoDB, Mongoose, SQL, browser storage, data modelling.</p>
            <p><strong>AI &amp; orchestration:</strong> Groq API integration, LangGraph agent prototypes, tool-using workflows.</p>
            <p><strong>Computer vision:</strong> Python, OpenCV, YOLO11n, Streamlit.</p>
            <p><strong>Interactive 3D:</strong> Three.js, React Three Fiber.</p>
            <p><strong>Data &amp; BI learning:</strong> Power BI, DAX, Microsoft Fabric coursework.</p>
            <p className="cv-note">Technology exposure varies by project. Power BI / PL-300-related learning is coursework; no PL-300 certification is claimed.</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>Professional Experience</h2>
          <div className="cv-entry">
            <div className="cv-entry-heading">
              <h3>Computer Science Educator &amp; Hostel Warden</h3>
              <span>Aug 2022 – Present</span>
            </div>
            <p className="cv-place">Al-Bi’that Boys School &amp; College</p>
            <ul>
              <li>Teach Computer Science for First Year (Class XI) and Second Year (Class XII) college students.</li>
              <li>Plan and revise syllabus content, explain technical topics, guide exercises and practice, and support classroom revision.</li>
              <li>Mentor student projects through problem framing, productive AI-tool use, and introductory AI orchestration and workflow automation concepts.</li>
              <li>Support school, college, and hostel responsibilities.</li>
            </ul>
          </div>
          <div className="cv-entry">
            <div className="cv-entry-heading">
              <h3>Digital Marketing Intern</h3>
              <span>27 Jun – 7 Aug 2026</span>
            </div>
            <p className="cv-place">Atlas Honda Limited — Motorcycle Business · Head Office, MacLeod Road, Lahore</p>
            <p>Completed a six-week internship with the motorcycle business digital marketing team.</p>
          </div>
        </section>

        <section className="cv-section">
          <h2>Selected Engineering Projects</h2>
          {engineeringProjects.map((project) => (
            <div className="cv-entry" key={project.name}>
              <div className="cv-entry-heading">
                <h3>{project.name}</h3>
                <span>{project.period}</span>
              </div>
              <p>{project.detail}</p>
              <p className="cv-note">{project.contribution}</p>
              <div className="cv-project-links">
                {project.links.map(([label, url]) => (
                  <a href={url} target={url.startsWith("/") ? undefined : "_blank"} rel={url.startsWith("/") ? undefined : "noreferrer"} key={url}>{label} ↗</a>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="cv-section">
          <h2>Independent Products &amp; Prototypes</h2>
          {independentProjects.map((project) => (
            <div className="cv-entry" key={project.name}>
              <h3>{project.name}</h3>
              <p>{project.detail}</p>
              <div className="cv-project-links">
                {project.links.map(([label, url]) => (
                  <a href={url} target="_blank" rel="noreferrer" key={url}>{label} ↗</a>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="cv-section">
          <h2>Education</h2>
          <div className="cv-entry">
            <div className="cv-entry-heading">
              <h3>Bachelor of Science in Computer Science (BSCS)</h3>
              <span>2022 – 2026</span>
            </div>
            <p className="cv-place">FAST National University of Computer and Emerging Sciences · Chiniot-Faisalabad Campus</p>
          </div>
        </section>

        <footer className="cv-footer">
          <span>Syed Muhammad Ali Naqvi</span>
          <span>Portfolio: ali-3d-profile.vercel.app</span>
        </footer>
      </article>
    </main>
  );
}
