import { ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, GraduationCap, Layers3 } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";
import Reveal from "@/components/Reveal";

const journey = [
  { date: "27 JUN — 7 AUG 2026", title: "Digital Marketing Intern", place: "Atlas Honda Pakistan · Head Office, MacLeod Road, Lahore", detail: "Gained practical exposure to Power BI, Power Query, Microsoft Fabric, data preparation, data modelling, DAX fundamentals, and dashboard-oriented reporting." },
  { date: "AUG 2022", title: "Computer Science Educator & Computer Lab In-Charge", place: "Al Bethat Boys School & College", detail: "Taught Computer Science and programming, prepared learning material, supported practical sessions, and helped students apply core computing concepts." },
  { date: "AUG 2022 — AUG 2026", title: "Hostel Warden & Student Mentor", place: "Bethat Trust Student Hostel", detail: "Supported hostel operations, student welfare and discipline, and provided academic guidance in a structured residential learning environment." },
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
  { name: "AutiSmart", type: "HEALTHCARE · AI-ASSISTED PLATFORM", detail: "A full-stack assistive healthcare project exploring multimodal interaction, progress tracking, therapy support, and parent–expert workflows. It is not a diagnostic tool." },
  { name: "ClinicOS", type: "HEALTHCARE · OPERATIONS", detail: "An operations-focused healthcare platform designed around structured clinic workflows, records, and role-based management." },
  { name: "SchoolIEP", type: "EDTECH · STUDENT SUPPORT", detail: "An educational planning application focused on organizing individualized student support and practical learning workflows." },
  { name: "EduConnect", type: "EDTECH · STUDENT COMMUNITY", detail: "A full-stack student support platform combining discussion forums, academic counselling workflows, resource sharing, and an admin dashboard." },
  { name: "MERN E-Commerce Platform", type: "FULL-STACK · WEB APPLICATION", detail: "A full-stack commerce application with product catalogue, cart, checkout, authentication, and administrative workflows." },
  { name: "Multiplayer Chess Game", type: "REAL-TIME · INTERACTIVE APPLICATION", detail: "A browser-based multiplayer game with real-time game-state synchronization and spectator functionality using Socket.IO." },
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
          <a href="#identity">Identity</a><a href="#journey">Journey</a><a href="#skills">Skills</a><a href="#projects">Creations</a><a href="#contact">Contact</a>
        </nav>
        <details className="mobile-nav"><summary aria-label="Open navigation menu">☰</summary><nav aria-label="Mobile navigation"><a href="#identity">Identity</a><a href="#journey">Journey</a><a href="#skills">Skills</a><a href="#projects">Creations</a><a href="#contact">Contact</a></nav></details>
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
            <a className="button-primary" href="#identity">Explore my universe <ArrowUpRight size={15}/></a>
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
        <div className="section-kicker">04 / SELECTED CREATIONS</div><h2>Ideas made tangible.</h2><p className="section-intro">A selection of projects and experiments across software, learning, and intelligent systems. Project details and live links will be expanded as each public release is verified.</p>
        <div className="project-grid">{projects.map((item,i)=><Reveal key={item.name} delay={i * 0.06}><article className="project-card"><div className="project-top"><span>PROJECT 0{i+1}</span></div><small>{item.type}</small><h3>{item.name}</h3><details className="project-details"><summary>Project overview <span aria-hidden="true">+</span></summary><p>{item.detail}</p></details></article></Reveal>)}</div>
        <a className="text-link" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">Explore public repositories <ArrowUpRight size={15}/></a>
      </section>

      <section className="section focus-section" id="innovation">
        <div className="section-kicker">05 / THE NEXT FRONTIER</div><h2>Beyond what exists. Into what is possible.</h2><div className="focus-grid"><Reveal><article><BrainCircuit/><h3>AI &amp; intelligent systems</h3><p>Exploring practical AI integration and human-centred intelligent experiences.</p></article></Reveal><Reveal delay={0.08}><article><BriefcaseBusiness/><h3>Useful digital products</h3><p>Building thoughtful tools for real needs across education and everyday workflows.</p></article></Reveal><Reveal delay={0.16}><article><GraduationCap/><h3>Learning that compounds</h3><p>Sharing knowledge, staying curious, and making technology easier to approach.</p></article></Reveal></div>
      </section>

      <section className="section contact-section" id="contact"><div className="section-kicker">06 / START A CONVERSATION</div><h2>Good ideas begin with a connection.</h2><p className="section-intro">Interested in software, AI, education, or building something meaningful? Let's connect.</p><div className="hero-actions"><a className="button-primary" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a><a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">Visit GitHub <Code2 size={15}/></a></div></section>
      <footer className="footer"><span>© {new Date().getFullYear()} SYED MUHAMMAD ALI NAQVI</span><span>BEYOND THE SCREEN · BUILT TO EVOLVE</span></footer>
    </main>
  );
}
