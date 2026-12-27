import { ArrowDown, ArrowUpRight, BrainCircuit, Code2, Cpu, GraduationCap, Layers3, Sparkles } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";
import MobileNav from "@/components/MobileNav";
import ScrollReveal from "@/components/ScrollReveal";

const journey = [
  { date: "2022 — 2026", category: "EDUCATION", title: "BS Computer Science", place: "FAST-NUCES", detail: "Completed a Bachelor of Science in Computer Science, building a foundation in computing, software development, and practical problem-solving." },
  { date: "AUG 2022 — PRESENT", category: "TEACHING & SERVICE", status: "ONGOING", title: "Educator & Hostel Warden", place: "Al-Bi’that Boys School & College", detail: "Teaching computer science and supporting students across the school, college, and hostel environment.", ongoing: true },
  { date: "27 JUN — 7 AUG 2026", category: "PROFESSIONAL EXPERIENCE", title: "Digital Marketing Intern", place: "Atlas Honda Limited — Motorcycle Business", detail: "Completed a digital marketing internship with the motorcycle business team at the MacLeod Road Head Office in Lahore." },
];

const skills = [
  { name: "Full-Stack Development", detail: "React, Node.js, Express, MongoDB, Mongoose, and JWT across documented application prototypes", icon: Code2 },
  { name: "AI Integration & Orchestration", detail: "Groq API integration and LangGraph-based tool-using agent prototypes", icon: BrainCircuit },
  { name: "Computer Vision", detail: "Python, OpenCV, YOLO11n, and Streamlit in desktop-oriented prototypes", icon: Cpu },
  { name: "Interactive Web Engineering", detail: "Next.js, TypeScript, Three.js, React Three Fiber, and browser-based products", icon: Layers3 },
  { name: "Computer Science Education", detail: "Class XI–XII teaching, syllabus planning, guided practice, and student mentorship", icon: GraduationCap },
  { name: "Data & BI Learning", detail: "Power BI, data modelling, DAX, and Microsoft Fabric coursework — not a PL-300 certification", icon: Sparkles },
];

type FeaturedProject = { name: string; type: string; status: string; detail: string; caseStudy: string; repository: string; preview: string; previewLabel: string; };
type IndependentProject = { name: string; type: string; status: string; detail: string; website?: string; repository: string; preview?: string; previewLabel?: string; };

const projects: FeaturedProject[] = [
  {
    name: "AutiSmart",
    type: "HEALTHCARE TECHNOLOGY · TEAM FINAL YEAR PROJECT",
    status: "Collaborative academic prototype",
    detail: "A FAST-NUCES team project for assistive autism-care and assessment workflows. My documented contribution: full-stack development and AI integration. It is not clinically validated and is not a diagnostic or treatment system.",
    caseStudy: "https://alishah1029384756.github.io/AliShah1029384756/projects/autismart.html",
    repository: "https://github.com/AliShah1029384756/Fyp-Autismart",
    preview: "https://alishah1029384756.github.io/AliShah1029384756/demos/autismart/",
    previewLabel: "Sample-data preview",
  },
  {
    name: "ClinicOS",
    type: "HEALTHCARE WORKFLOWS · FULL-STACK PROTOTYPE",
    status: "Academic prototype · no public live deployment",
    detail: "Models clinic and therapy operations around therapist profiles, sessions, treatment plans, attendance, and progress workflows. Its browser preview uses fictional sample data and is not connected to the backend or authentication API.",
    caseStudy: "https://alishah1029384756.github.io/AliShah1029384756/projects/clinicos.html",
    repository: "https://github.com/AliShah1029384756/ClinicOS",
    preview: "https://alishah1029384756.github.io/AliShah1029384756/demos/clinicos/",
    previewLabel: "Simulated preview",
  },
  {
    name: "SchoolIEP",
    type: "EDUCATION TECHNOLOGY · IEP WORKFLOWS",
    status: "Academic prototype · no public live deployment",
    detail: "Models Individualized Education Plan workflows for student records, learning goals, parent coordination, and progress reports. The browser preview uses fictional data and does not connect to backend persistence or authentication.",
    caseStudy: "https://alishah1029384756.github.io/AliShah1029384756/projects/schooliep.html",
    repository: "https://github.com/AliShah1029384756/SchoolIEP",
    preview: "https://alishah1029384756.github.io/AliShah1029384756/demos/schooliep/",
    previewLabel: "Simulated preview",
  },
];

const independentProjects: IndependentProject[] = [
  {
    name: "Spanish Seekho",
    type: "INDEPENDENT EDTECH PRODUCT",
    status: "Live · GitHub Pages",
    detail: "A Roman Urdu-first Spanish-learning platform with A1–C2 learning pathways, Urdu and English interface support, browser-based practice, and local progress. The level labels are learning pathways, not official CEFR accreditation.",
    website: "https://alishah1029384756.github.io/Spanish-Seekho/",
    repository: "https://github.com/AliShah1029384756/Spanish-Seekho",
  },
  {
    name: "Arcade Lab",
    type: "INTERACTIVE WEB GAMES",
    status: "Live · GitHub Pages",
    detail: "A free browser arcade with 28 standalone games built using HTML, CSS, and JavaScript. Designed for quick play without accounts, downloads, or a paid backend.",
    website: "https://alishah1029384756.github.io/Arcade-Lab/",
    repository: "https://github.com/AliShah1029384756/Arcade-Lab",
  },
  {
    name: "VisionSpeak",
    type: "COMPUTER VISION · DESKTOP PROTOTYPE",
    status: "Source-reviewed · hardware QA pending",
    detail: "A Windows/Streamlit prototype using OpenCV and YOLO11n for webcam object detection with English/Urdu voice announcements. Its browser preview is illustrative and does not run the original model or speech engine.",
    repository: "https://github.com/AliShah1029384756/VisionSpeak",
    preview: "https://alishah1029384756.github.io/AliShah1029384756/demos/visionspeak/",
    previewLabel: "Illustrative preview",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <a className="skip-link" href="#identity">Skip to main content</a>
      <ScrollReveal />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Syed Muhammad Ali Naqvi home">
          <span className="brand-mark">AN</span>
          <span className="brand-name">SYED MUHAMMAD ALI NAQVI<span className="brand-sub"> / DIGITAL PROFILE</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#identity">Identity</a><a href="#journey">Journey</a><a href="#skills">Expertise</a><a href="#projects">Work</a><a href="#innovation">Products</a><a href="#mentorship">Teaching</a><a href="#contact">Contact</a>
        </nav>
        <MobileNav />
        <div className="status"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">SOFTWARE ENGINEERING · HEALTHCARE · EDTECH</div>
          <p className="hero-overline">HELLO, I AM</p>
          <h1 id="hero-title">SYED MUHAMMAD<br/><span>ALI NAQVI.</span></h1>
          <p className="hero-subtitle">Full-Stack Software Engineer <i>·</i> Healthcare &amp; EdTech <i>·</i> AI Integration <i>·</i> CS Educator</p>
          <p className="hero-description">I build practical software across healthcare and education, integrate AI where it adds value, and create independent learning products. I also teach and mentor the next generation of builders.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore selected work <ArrowUpRight size={15}/></a>
            <a className="button-ghost" href="/cv" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={15}/></a>
          </div>
          <div className="hero-meta" aria-label="Professional background"><div className="meta-item"><strong>FAST-NUCES</strong><span>BS Computer Science · 2022–2026</span></div><div className="meta-item"><strong>AL-BI’THAT</strong><span>Teaching &amp; hostel service · 2022–present</span></div><div className="meta-item"><strong>ATLAS HONDA</strong><span>Digital marketing internship · 2026</span></div></div>
        </div>
        <SceneLoader />
        <a className="scroll-cue" href="#identity"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="section identity-section" id="identity">
        <div className="section-kicker">01 / THE PERSON BEHIND THE WORK</div>
        <div className="identity-grid"><div><h2>Curiosity, translated into useful work.</h2></div><div><p className="section-intro">I am Syed Muhammad Ali Naqvi — a computer science graduate, software engineer, and educator. I enjoy turning ideas into practical digital experiences and exploring how technology can make everyday tasks and learning more accessible.</p><p className="section-intro">My work and interests span full-stack development, AI integration, computer vision, healthcare technology, and education. I value thoughtful execution, continuous learning, and building things that serve a real purpose.</p></div></div>
        <div className="identity-stats"><div><strong>01</strong><span>Curious by nature</span></div><div><strong>02</strong><span>Focused on building</span></div><div><strong>03</strong><span>Committed to teaching</span></div></div>
      </section>

      <section className="section" id="journey">
        <div className="section-kicker">02 / THE JOURNEY</div><h2>A path shaped by learning, teaching, and building.</h2><p className="section-intro">From a computer science education to a continuing role in student development and an industry internship, these experiences each bring a different perspective to my work.</p>
        <div className="timeline">{journey.map((item, i)=><article className="timeline-item" key={item.title}><div className="timeline-marker">{String(i+1).padStart(2,"0")}</div><div className="timeline-content"><div className="timeline-meta"><small>{item.date}</small><span className="timeline-category">{item.category}</span>{item.ongoing && <span className="timeline-status">{item.status}</span>}</div><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div></article>)}</div>
      </section>

      <section className="section" id="skills">
        <div className="section-kicker">03 / AREAS OF EXPERTISE</div><h2>Technical range. Practical mindset.</h2><p className="section-intro">The disciplines I apply, the technologies I explore, and the capabilities I continue to strengthen.</p>
        <div className="skill-grid">{skills.map((item)=><article className="skill-card" key={item.name}><item.icon size={21}/><h3>{item.name}</h3><p>{item.detail}</p></article>)}</div>
      </section>

      <section className="section" id="projects">
        <div className="section-kicker">04 / SELECTED PROJECTS</div><h2>Ideas, shaped into useful digital experiences.</h2><p className="section-intro">A curated look at learning platforms, assistive technology, and interactive experiments — with a closer look at a featured build.</p>
        <div className="project-grid project-grid-featured">{projects.map((item,i)=><article className={i===0 ? "project-card project-card-featured" : "project-card"} key={item.name}><div className="project-top"><span className="project-number">0{i+1}</span><span className="project-label">{item.status}</span></div><small>{item.type}</small><h3>{item.name}</h3><p>{item.detail}</p><div className="project-actions"><a className="project-action" href={item.caseStudy} target="_blank" rel="noreferrer">Case study <ArrowUpRight size={13}/></a><a className="project-action" href={item.repository} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={13}/></a><a className="project-action" href={item.preview} target="_blank" rel="noreferrer">{item.previewLabel} <ArrowUpRight size={13}/></a></div></article>)}</div>
        <a className="text-link" href="https://alishah1029384756.github.io/AliShah1029384756/projects.html" target="_blank" rel="noreferrer">Explore the broader project directory <ArrowUpRight size={15}/></a>
      </section>

      <section className="section" id="innovation">
        <div className="section-kicker">05 / INDEPENDENT PRODUCTS &amp; EXPERIMENTS</div><h2>Products built to teach, explore, and play.</h2><p className="section-intro">Beyond the selected engineering projects, these independent builds show how I turn learning goals and practical ideas into accessible digital experiences.</p>
        <div className="project-grid project-grid-products">{independentProjects.map((item,i)=><article className="project-card" key={item.name}><div className="project-top"><span className="project-number">0{i+1}</span><span className="project-label">{item.status}</span></div><small>{item.type}</small><h3>{item.name}</h3><p>{item.detail}</p><div className="project-actions">{item.website && <a className="project-action" href={item.website} target="_blank" rel="noreferrer">Open product <ArrowUpRight size={13}/></a>}<a className="project-action" href={item.repository} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={13}/></a>{item.preview && <a className="project-action" href={item.preview} target="_blank" rel="noreferrer">{item.previewLabel} <ArrowUpRight size={13}/></a>}</div></article>)}</div>
      </section>
      <section className="section" id="mentorship">
        <div className="section-kicker">06 / TEACHING &amp; MENTORSHIP</div><h2>Helping people turn curiosity into capability.</h2><p className="section-intro">Teaching is part of my professional identity, not a footnote. I teach Computer Science for college students and guide learners through project framing, practical development, and responsible use of AI tools.</p>
        <div className="focus-grid"><article><GraduationCap/><h3>Computer Science teaching</h3><p>Class XI–XII teaching, syllabus planning and revision, topic explanation, guided exercises, and classroom practice.</p></article><article><BrainCircuit/><h3>Project mentorship</h3><p>Helping students identify real-world problems, use AI tools productively, and understand introductory AI orchestration and workflow automation.</p></article><article><Layers3/><h3>Student-built work</h3><p>Student projects remain student-owned. SmartAttend AI is one documented student-built attendance prototype; it is not presented as my personal product.</p><a className="project-action mentorship-action" href="https://github.com/aaa234-design/SmartAttend-AI" target="_blank" rel="noreferrer">View student repository <ArrowUpRight size={13}/></a></article></div>
      </section>

      <section className="section contact-section" id="contact"><div className="section-kicker">07 / CONTACT</div><h2>Have a thoughtful project in mind?</h2><p className="section-intro">I’m open to conversations around software engineering, AI integration, education technology, and meaningful digital products.</p><div className="hero-actions"><a className="button-primary" href="mailto:shahyed99@gmail.com">Email Ali <ArrowUpRight size={15}/></a><a className="button-ghost" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a><a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">View GitHub <Code2 size={15}/></a><a className="button-ghost" href="/cv" target="_blank" rel="noreferrer">View CV <ArrowUpRight size={15}/></a></div></section>
      <footer className="footer"><span>© {new Date().getFullYear()} SYED MUHAMMAD ALI NAQVI</span><span>BEYOND THE SCREEN · BUILT TO EVOLVE</span></footer>
    </main>
  );
}