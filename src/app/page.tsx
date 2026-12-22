import { ArrowDown, ArrowUpRight, Code2, Cpu, GraduationCap } from "lucide-react";
import SceneLoader from "@/components/scene/SceneLoader";

const focusAreas = [
  {
    number: "01 / ENGINEERING",
    title: "Build with purpose.",
    text: "Full-stack experiences shaped around real problems, thoughtful interfaces, and dependable engineering.",
  },
  {
    number: "02 / INTELLIGENCE",
    title: "Connect human ideas with AI.",
    text: "Exploring AI integration, computer vision, and practical intelligent tools for everyday challenges.",
  },
  {
    number: "03 / EDUCATION",
    title: "Make knowledge move.",
    text: "Teaching computer science and building learning experiences that make technology more accessible.",
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="ALI home">
          <span className="brand-mark">A.</span>
          <span>ALI <span style={{ color: "#7189a8", fontWeight: 400 }}> / DIGITAL IDENTITY</span></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">Identity</a>
          <a href="#focus">Focus</a>
          <a href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">GitHub ↗</a>
        </nav>
        <div className="status"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow">WELCOME TO MY DIGITAL UNIVERSE</div>
          <h1 id="hero-title">BEYOND<span>THE SCREEN.</span></h1>
          <p className="hero-subtitle">
            I&apos;m <strong>Syed Muhammad Ali Naqvi</strong> — a Full-Stack Software Engineer exploring the space where technology, intelligence, and people meet.
          </p>
          <p className="hero-description">
            Healthcare &amp; EdTech · AI Integration · Computer Science Education
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#about">Explore my universe <ArrowUpRight size={15} /></a>
            <a className="button-ghost" href="https://github.com/AliShah1029384756" target="_blank" rel="noreferrer">View GitHub <Code2 size={15} /></a>
          </div>
          <div className="hero-meta">
            <div className="meta-item"><strong>FAST-NUCES</strong><span>BS Computer Science</span></div>
            <div className="meta-item"><strong>2022 — 2026</strong><span>Academic journey</span></div>
            <div className="meta-item"><strong>PAKISTAN</strong><span>Based in</span></div>
          </div>
        </div>
        <SceneLoader />
      </section>

      <section className="section" id="about">
        <div className="section-kicker">01 / THE PERSON BEHIND THE PIXELS</div>
        <h2>Curiosity is the starting point.</h2>
        <p className="section-intro">
          I am a computer science graduate, software builder, and educator. I enjoy turning ideas into useful digital experiences — from web applications and learning tools to experiments with AI.
        </p>
      </section>

      <section className="section" id="focus">
        <div className="section-kicker">02 / WHAT DRIVES THE WORK</div>
        <h2>Three connected dimensions.</h2>
        <p className="section-intro">A blend of engineering, exploration, and education — grounded in building things that serve a purpose.</p>
        <div className="feature-grid">
          {focusAreas.map((item) => (
            <article className="feature-card" key={item.number}>
              <small>{item.number}</small>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-kicker">03 / THE NEXT DISCOVERY</div>
        <h2>More than a list of projects.</h2>
        <p className="section-intro">
          This space will grow into an interactive map of my journey, selected projects, technologies, experiments, and the ideas I am still exploring.
        </p>
        <div className="hero-actions">
          <a className="button-ghost" href="https://www.linkedin.com/in/syed-muhammad-ali-naqvi-1a9576331/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={15} /></a>
          <a className="button-ghost" href="mailto:">Contact me <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} ALI — BEYOND THE SCREEN</span>
        <span>DESIGNED TO EXPLORE · BUILT TO EVOLVE</span>
      </footer>
    </main>
  );
}