import { ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, GraduationCap, Layers3, Sparkles } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";
import Reveal from "@/components/Reveal";

const journey = [
  { date: "2022 — 2026", title: "BS Computer Science", place: "FAST-NUCES", detail: "A journey through computer science, software engineering, and building practical solutions." },
  { date: "AUG 2022 — PRESENT", title: "Educator & Hostel Warden", place: "Al-Bi’that Boys School & College", detail: "Teaching, mentoring students, and supporting the day-to-day hostel environment." },
  { date: "27 JUN — 7 AUG 2026", title: "Digital Marketing Intern", place: "Atlas Honda Pakistan · Head Office, MacLeod Road, Lahore", detail: "Gained practical exposure to Power BI, Microsoft Fabric, data modelling, and DAX within the digital marketing internship." },
];

const skills = [
  { name: "Full-Stack Development", detail: "Building web experiences and practical applications", icon: Code2 },
  { name: "AI Integration", detail: "Connecting intelligent tools with real-world workflows", icon: BrainCircuit },
  { name: "Computer Vision", detail: "Exploring visual intelligence and interaction", icon: Cpu },
  { name: "Data & Analytics", detail: "Data modelling, reporting, and Power BI learning", icon: Layers3 },
  { name: "Computer Science Education", detail: "Teaching concepts through accessible learning", icon: GraduationCap },
  { name: "Product Thinking", detail: "Turning ideas into useful, human-centred tools", icon: Sparkles },
];

const projects = [
  { name: "Spanish Seekho", type: "EDTECH · LANGUAGE LEARNING", detail: "A learning platform focused on making Spanish accessible to Pakistani learners." },
  { name: "AutiSmart", type: "HEALTHCARE · AI CONCEPT", detail: "An AI-focused project exploring supportive tools and accessible experiences." },
  { name: "VisionSpeak", type: "COMPUTER VISION · OFFLINE AI", detail: "Exploring visual understanding paired with voice-based interaction." },
  { name: "Arcade Lab", type: "INTERACTIVE WEB EXPERIENCES", detail: "A growing collection of browser-based game experiments." },
  { name: "EduConnect", type: "EDTECH", detail: "A concept centred on improving educational connection and workflows." },
  { name: "SmartAttend-AI", type: "AI · EDUCATION", detail: "An exploration of smarter attendance workflows." },
];

export default function Home() {
  return (
    <main className="site-shell">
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
          <h1 id="hero-title">SYED MUHAMMAD<br/><span>ALI NAQVI.</span></h1>
          <p className="hero-subtitle">Full-Stack Software Engineer <i>·</i> AI Explorer <i>·</i> Computer Science Educator</p>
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
        <div className="project-grid">{projects.map((item,i)=><Reveal key={item.name} delay={i * 0.06}><article className="project-card"><div className="project-top"><span>0{i+1}</span><ArrowUpRight size={17}/></div><small>{item.type}</small><h3>{item.name}</h3><p>{item.detail}</p></article></Reveal>)}</div>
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
