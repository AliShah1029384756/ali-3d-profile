import { ArrowDown, ArrowUpRight, BrainCircuit, BriefcaseBusiness, Code2, Cpu, GraduationCap, Layers3, Sparkles } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";
import MobileNav from "@/components/MobileNav";
import ScrollReveal from "@/components/ScrollReveal";

const journey = [
  { date: "2022 — 2026", category: "EDUCATION", title: "BS Computer Science", place: "FAST-NUCES", detail: "Completed a Bachelor of Science in Computer Science, building a foundation in computing, software development, and practical problem-solving." },
  { date: "AUG 2022 — PRESENT", category: "TEACHING & SERVICE", status: "ONGOING", title: "Educator & Hostel Warden", place: "Al-Bi’that Boys School & College", detail: "Teaching computer science and supporting students across the school, college, and hostel environment.", ongoing: true },
  { date: "27 JUN — 7 AUG 2026", category: "PROFESSIONAL EXPERIENCE", title: "Digital Marketing Intern", place: "Atlas Honda Cars (Pakistan) Ltd.", detail: "Completed a digital marketing internship supporting motorcycle-related work with the head-office team in Lahore." },
];

const skills = [
  { name: "Full-Stack Development", detail: "Building responsive web experiences and practical applications", icon: Code2 },
  { name: "AI Integration", detail: "Connecting AI tools with useful, real-world workflows", icon: BrainCircuit },
  { name: "Computer Vision", detail: "Exploring visual intelligence and accessible interaction", icon: Cpu },
  { name: "Data & Analytics", detail: "Data modelling, reporting, and applied Power BI learning", icon: Layers3 },
  { name: "Computer Science Education", detail: "Making technical concepts clearer through teaching", icon: GraduationCap },
  { name: "Product Thinking", detail: "Turning practical needs into thoughtful digital tools", icon: Sparkles },
];

const projects = [
  { name: "Spanish Seekho", type: "EDTECH · LANGUAGE LEARNING", detail: "A structured Spanish-learning platform with 183 lessons across A1–C2, designed around Roman Urdu with Urdu and English support." },
  { name: "AutiSmart", type: "HEALTHCARE · AI", detail: "An assistive technology project exploring supportive and accessible AI experiences." },
  { name: "VisionSpeak", type: "COMPUTER VISION · OFFLINE AI", detail: "An experiment combining visual understanding with voice-based interaction." },
  { name: "Arcade Lab", type: "INTERACTIVE WEB EXPERIENCES", detail: "A collection of original browser-based games and interactive experiments." },
  { name: "EduConnect", type: "EDTECH", detail: "A project concept focused on improving educational communication and workflows." },
  { name: "SmartAttend-AI", type: "AI · EDUCATION", detail: "An exploration of more efficient, technology-assisted attendance workflows." },
];

export default function Home() {
  return (
    <main className="site-shell">
      <ScrollReveal />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Syed Muhammad Ali Naqvi home">
          <span className="brand-mark">AN</span>
          <span className="brand-name">SYED MUHAMMAD ALI NAQVI<span className="brand-sub"> / DIGITAL PROFILE</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#identity">Identity</a><a href="#journey">Journey</a><a href="#skills">Expertise</a><a href="#projects">Projects</a><a href="#contact">Contact</a>
        </nav>
        <MobileNav />
        <div className="status"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">SOFTWARE ENGINEERING · AI · EDUCATION</div>
          <p className="hero-overline">HELLO, I AM</p>
          <h1 id="hero-title">SYED MUHAMMAD<br/><span>ALI NAQVI.</span></h1>
          <p className="hero-subtitle">Full-Stack Software Engineer <i>·</i> AI Integration <i>·</i> Computer Science Educator</p>
          <p className="hero-description">I build practical digital products and thoughtful web experiences, bringing together software engineering, AI, and education. Explore the work, ideas, and experiences behind what I create.</p>
          <div className="hero-actions">
            <a className="button-primary" href="#projects">Explore selected work <ArrowUpRight size={15}/></a>
            <a className="button-ghost" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a>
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
        <div className="project-grid">{projects.map((item,i)=><article className={i===0 ? "project-card project-card-featured" : "project-card"} key={item.name}><div className="project-top"><span className="project-number">0{i+1}</span><span className="project-label">{i===0 ? "FEATURED BUILD" : "PROJECT INDEX"}</span></div><small>{item.type}</small><h3>{item.name}</h3><p>{item.detail}</p>{i===0 && <span className="project-feature-note">A1–C2 · 183 LESSONS · MULTILINGUAL LEARNING</span>}</article>)}</div>
        <a className="text-link" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">Explore public repositories <ArrowUpRight size={15}/></a>
      </section>

      <section className="section focus-section" id="innovation">
        <div className="section-kicker">05 / THE NEXT FRONTIER</div><h2>Exploring what technology can make possible.</h2><div className="focus-grid"><article><BrainCircuit/><h3>AI &amp; intelligent systems</h3><p>Integrating AI capabilities into practical, human-centred digital experiences.</p></article><article><BriefcaseBusiness/><h3>Useful digital products</h3><p>Building thoughtful tools around real needs in education and everyday workflows.</p></article><article><GraduationCap/><h3>Learning &amp; knowledge sharing</h3><p>Continuing to learn, teach, and make technical ideas easier to understand.</p></article></div>
      </section>

      <section className="section contact-section" id="contact"><div className="section-kicker">06 / CONTACT</div><h2>Have a thoughtful project in mind?</h2><p className="section-intro">I’m open to conversations around software engineering, AI integration, education technology, and meaningful digital products.</p><div className="hero-actions"><a className="button-primary" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15}/></a><a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">View GitHub <Code2 size={15}/></a></div></section>
      <footer className="footer"><span>© {new Date().getFullYear()} SYED MUHAMMAD ALI NAQVI</span><span>BEYOND THE SCREEN · BUILT TO EVOLVE</span></footer>
    </main>
  );
}