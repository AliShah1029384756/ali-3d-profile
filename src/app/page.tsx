import { ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, ExternalLink, GraduationCap, Layers3 } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";
import Reveal from "@/components/Reveal";
import MobileNav from "@/components/MobileNav";

const journey = [
  { date: "27 JUN — 7 AUG 2026", title: "Digital Marketing Intern", place: "Atlas Honda Pakistan · Head Office, MacLeod Road, Lahore", detail: "Gained practical exposure to Power BI, Power Query, Microsoft Fabric, data preparation, data modelling, DAX fundamentals, and dashboard-oriented reporting." },
  { date: "AUG 2022 — PRESENT", title: "Computer Science Educator & Computer Lab In-Charge", place: "Al-Bi’that Boys School & College", detail: "Taught Computer Science and programming, prepared learning material, supported practical sessions, and helped students apply core computing concepts." },
  { date: "AUG 2022 — PRESENT", title: "Hostel Warden & Student Mentor", place: "Bethat Trust Student Hostel", detail: "Continue supporting hostel operations, student welfare and discipline, and providing academic guidance in a structured residential learning environment." },
  { date: "2022 — 2026", title: "BS Computer Science", place: "FAST-NUCES · Chiniot-Faisalabad Campus", detail: "Completed a Bachelor of Science in Computer Science, building foundations across software engineering, systems, and practical computing." },
];

const skills = [
  { name: "Full-Stack Engineering", detail: "Building web applications with React, Node.js, Express, databases, and REST APIs", icon: Code2 },
  { name: "Backend & APIs", detail: "Designing application workflows, authentication, data models, and service integrations", icon: Layers3 },
  { name: "AI Integration & Orchestration", detail: "Working with LLM integrations, LangGraph agent prototypes, and AI-assisted workflows", icon: BrainCircuit },
  { name: "Data & Business Intelligence", detail: "Power BI, Power Query, data preparation, modelling, and DAX fundamentals", icon: Cpu },
  { name: "Systems & Programming", detail: "Programming foundations across JavaScript, Python, C, C++, Java, SQL, and low-level work", icon: Code2 },
  { name: "Computer Science Education", detail: "Teaching computing concepts, preparing learning resources, and mentoring students", icon: GraduationCap },
];

const projects = [
  { name: "AutiSmart", type: "HEALTHCARE · ASSISTIVE TECHNOLOGY", status: "TEAM FYP · SAMPLE PREVIEW", detail: "A collaborative FAST-NUCES Final Year Project exploring caregiver-support workflows, structured assessments, progress tracking, AI-assisted activities, and role-based experiences. It is an academic assistive project, not a clinically validated diagnostic or treatment system.", stack: ["React", "Node.js", "Express", "MongoDB", "Groq API"], links: [{ label: "Case study", href: "https://alishah1029384756.github.io/AliShah1029384756/projects/autismart.html" }, { label: "Sample preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/autismart/" }, { label: "Source", href: "https://github.com/AliShah1029384756/Fyp-Autismart" }] },
  { name: "ClinicOS", type: "HEALTHCARE · THERAPY OPERATIONS", status: "ACADEMIC PROTOTYPE · SAMPLE PREVIEW", detail: "A therapy-operations concept covering therapist profiles, session scheduling, attendance, treatment plans, goals, and progress. The current browser preview uses sample data; the frontend is not integrated with the repository backend.", stack: ["React", "Vite", "Express", "MongoDB"], links: [{ label: "Case study", href: "https://alishah1029384756.github.io/AliShah1029384756/projects/clinicos.html" }, { label: "Sample preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/clinicos/" }, { label: "Source", href: "https://github.com/AliShah1029384756/ClinicOS" }] },
  { name: "SchoolIEP", type: "EDTECH · INDIVIDUALIZED LEARNING SUPPORT", status: "ACADEMIC PROTOTYPE · SAMPLE PREVIEW", detail: "An education-support concept for organizing student records, individualized education plans, learning goals, parent or guardian records, and progress reports. Its public browser preview is a standalone fictional sample-data experience.", stack: ["React", "Vite", "Express", "MongoDB"], links: [{ label: "Case study", href: "https://alishah1029384756.github.io/AliShah1029384756/projects/schooliep.html" }, { label: "Sample preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/schooliep/" }, { label: "Source", href: "https://github.com/AliShah1029384756/SchoolIEP" }] },
  { name: "EduConnect", type: "EDTECH · STUDENT SUPPORT", status: "FULL-STACK PROTOTYPE · SAMPLE PREVIEW", detail: "A student-support platform concept combining community discussion, counselling-request workflows, resource discovery, bookmarking, and progress visibility. Feature data currently uses process-local storage and resets when the server restarts.", stack: ["Node.js", "Express", "JavaScript", "HTML", "CSS"], links: [{ label: "Case study", href: "https://alishah1029384756.github.io/AliShah1029384756/projects/educonnect.html" }, { label: "Sample preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/educonnect/" }, { label: "Source", href: "https://github.com/AliShah1029384756/EduConnect" }] },
  { name: "E-Commerce Storefront", type: "COURSEWORK · WEB APPLICATION", status: "COURSEWORK PROTOTYPE", detail: "A multi-page storefront experience with catalogue, cart, and checkout presentation, alongside a separate Express authentication prototype. A complete transactional commerce backend, payment processing, and order APIs are not established.", stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"], links: [{ label: "Storefront preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/#shop" }, { label: "Source", href: "https://github.com/AliShah1029384756/ecommerce-website" }] },
  { name: "Multiplayer Chess Game", type: "REAL-TIME · INTERACTIVE APPLICATION", status: "COURSEWORK · BROWSER PREVIEW", detail: "A networked two-player chess implementation using Socket.IO for move synchronization and Chess.js for rule validation. The public browser preview is a standalone experience and is not connected to the original server.", stack: ["Node.js", "Socket.IO", "Chess.js", "JavaScript"], links: [{ label: "Play preview", href: "https://alishah1029384756.github.io/AliShah1029384756/demos/university-chess-game/" }, { label: "Source", href: "https://github.com/AliShah1029384756/chess-game" }] },
];

export default function Home() {
  return (
    <main className="site-shell" id="main-content" tabIndex={-1}>
      <a className="skip-link" href="#hero-title">Skip to main content</a>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Syed Muhammad Ali Naqvi home">
          <span className="brand-mark">AN</span>
          <span className="brand-name">SYED MUHAMMAD ALI NAQVI<span className="brand-sub"> / DIGITAL PROFILE</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#identity">Identity</a><a href="#journey">Journey</a><a href="#skills">Skills</a><a href="#projects">Projects</a><a href="#innovation">Focus</a><a href="#contact">Contact</a>
        </nav>
        <MobileNav />
        <div className="status"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">AN INTERACTIVE DIGITAL UNIVERSE</div>
          <p className="hero-overline">HELLO, I AM</p>
          <h1 id="hero-title" tabIndex={-1}>SYED MUHAMMAD<br/><span>ALI NAQVI.</span></h1>
          <p className="hero-subtitle">Full-Stack Software Engineer <i>·</i> AI Integration <i>·</i> Computer Science Educator</p>
          <p className="hero-description">I build meaningful digital experiences at the intersection of software, intelligent technology, and education. This is my journey, beyond the screen.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore selected work <ArrowUpRight size={15}/></a>
            <a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">GitHub <Code2 size={15}/></a>
          </div>
          <div className="hero-meta"><div className="meta-item"><strong>FAST-NUCES</strong><span>BS Computer Science</span></div><div className="meta-item"><strong>PAKISTAN</strong><span>Based in</span></div><div className="meta-item"><strong>BUILD · LEARN · TEACH</strong><span>My approach</span></div></div>
        </div>
        <SceneLoader />
        <a className="scroll-cue" href="#identity"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a>
      </section>

      <section className="section identity-section" id="identity">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PIXELS</div>
        <div className="identity-grid"><div><h2>Curiosity becomes creation.</h2></div><div><p className="section-intro">I am Syed Muhammad Ali Naqvi — a computer science graduate, software builder, and educator. I enjoy exploring how technology can solve practical problems, make learning more accessible, and create better digital experiences.</p><p className="section-intro">My interests span full-stack development, AI integration, computer vision, healthcare and education technology. I believe the best way to understand technology is to build with it.</p></div></div>
        <div className="identity-stats"><div><strong>01</strong><span>Curious mind</span></div><div><strong>02</strong><span>Builder mindset</span></div><div><strong>03</strong><span>Educator at heart</span></div></div>
      </section>

      <section className="section" id="journey">
        <div className="section-kicker">02 / THE JOURNEY</div><h2>Every chapter adds a new perspective.</h2><p className="section-intro">A few milestones that have shaped the way I learn, work, and build.</p>
        <div className="timeline">{journey.map((item, i)=><Reveal key={item.title} delay={i * 0.08}><article className="timeline-item"><div className="timeline-marker">{String(i+1).padStart(2,"0")}</div><div className="timeline-content"><small>{item.date}</small><h3>{item.title}</h3><h4>{item.place}</h4><p>{item.detail}</p></div></article></Reveal>)}</div>
      </section>

      <section className="section" id="skills">
        <div className="section-kicker">03 / THE TECHNOLOGY CONSTELLATION</div><h2>Tools are instruments. Ideas are the direction.</h2><p className="section-intro">The areas I work with, explore, and continue to develop.</p>
        <div className="skill-grid">{skills.map((item, i)=><Reveal key={item.name} delay={i * 0.06}><article className="skill-card"><item.icon size={21}/><h3>{item.name}</h3><p>{item.detail}</p></article></Reveal>)}</div>
      </section>

      <section className="section" id="projects">
        <div className="section-kicker">04 / SELECTED CREATIONS</div><h2>Ideas made tangible.</h2><p className="section-intro">A curated selection across healthcare, education, commerce, and real-time interaction. Explore a case study, open a sample preview, or inspect the source. Each destination is labelled clearly so a prototype is never mistaken for a production service.</p>
        <div className="project-grid">{projects.map((item,i)=><Reveal key={item.name} delay={i * 0.06}><article className="project-card"><div className="project-top"><span>PROJECT 0{i+1}</span><span className="project-status">{item.status}</span></div><small>{item.type}</small><h3>{item.name}</h3><details className="project-details"><summary>Project overview <span aria-hidden="true">+</span></summary><p>{item.detail}</p><div className="project-stack" aria-label={`${item.name} technology stack`}>{item.stack.map((tech)=><span key={tech}>{tech}</span>)}</div></details><div className="project-links">{item.links.map((link)=><a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label}<ExternalLink size={12}/></a>)}</div></article></Reveal>)}</div>
        <a className="text-link" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">Explore all public repositories <ArrowUpRight size={15}/></a>
      </section>

      <section className="section focus-section" id="innovation">
        <div className="section-kicker">05 / AREAS OF EXPLORATION</div><h2>Beyond what exists. Into what is possible.</h2><div className="focus-grid"><Reveal><article><BrainCircuit/><h3>AI &amp; intelligent systems</h3><p>Exploring practical AI integration and human-centred intelligent experiences.</p></article></Reveal><Reveal delay={0.08}><article><BriefcaseBusiness/><h3>Useful digital products</h3><p>Building thoughtful tools for real needs across education and everyday workflows.</p></article></Reveal><Reveal delay={0.16}><article><GraduationCap/><h3>Learning that compounds</h3><p>Sharing knowledge, staying curious, and making technology easier to approach.</p></article></Reveal></div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-kicker">06 / START A CONVERSATION</div>
        <div className="contact-panel">
          <div className="contact-orbit" aria-hidden="true"><span/><span/><span/></div>
          <div className="contact-content">
            <p className="contact-overline">HAVE A THOUGHTFUL PROJECT IN MIND?</p>
            <h2>Good ideas begin with a connection.</h2>
            <p className="section-intro">I welcome professional conversations around software engineering, practical AI integration, healthcare and educational technology, and meaningful learning experiences.</p>
            <div className="contact-topics" aria-label="Conversation topics"><span>Software engineering</span><span>AI integration</span><span>Healthcare &amp; EdTech</span><span>Education</span></div>
            <div className="hero-actions">
              <a className="button-primary" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Start on LinkedIn <ArrowUpRight size={15}/></a>
              <a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">Explore my GitHub <Code2 size={15}/></a>
            </div>
            <p className="contact-note">For a professional introduction, LinkedIn is the best place to reach me.</p>
          </div>
        </div>
      </section>
      <footer className="footer"><span>© {new Date().getFullYear()} SYED MUHAMMAD ALI NAQVI</span><span className="footer-signoff">BEYOND THE SCREEN <i aria-hidden="true">·</i> BUILT TO EVOLVE</span><a className="footer-top-link" href="#home">Back to top <ArrowUpRight size={13} aria-hidden="true"/></a></footer>
    </main>
  );
}
