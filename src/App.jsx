import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Atom,
  Braces,
  Code2,
  Cpu,
  ExternalLink,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Send,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import { profile, projects } from "./config.js";

const navigation = [
  ["About", "#about"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const roles = ["AIML Engineer", "Python Developer", "Problem Solver"];

const skillGroups = [
  {
    icon: Code2,
    title: "Programming languages",
    items: ["C", "Python"],
    tone: "violet",
  },
  {
    icon: Braces,
    title: "Web technologies",
    items: ["HTML", "CSS", "JavaScript"],
    tone: "blue",
  },
  {
    icon: Layers3,
    title: "Tools & platforms",
    items: ["Git", "GitHub", "VS Code"],
    tone: "blue",
  },
  {
    icon: Sparkles,
    title: "Currently learning",
    items: ["Data Structures & Algorithms", "Python Libraries", "Machine Learning", "Artificial Intelligence"],
    tone: "violet",
  },
];

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  const variants = reduceMotion
    ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
    : reveal;
  return (
    <motion.div
      className={className}
      variants={variants}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.14 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      className="social-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-hidden="true">
      <div className="visual-glow" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit-dot dot-one" />
      <div className="orbit-dot dot-two" />
      <div className="code-card">
        <div className="code-card-top">
          <div className="window-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <span>pradeep.py</span>
          <Terminal size={14} aria-hidden="true" />
        </div>
        <div className="code-lines" aria-hidden="true">
          <div><b>01</b><span><em>class</em> <strong>CuriousMind</strong>:</span></div>
          <div><b>02</b><span className="indent"><em>def</em> <strong>__init__</strong>(self):</span></div>
          <div><b>03</b><span className="indent-more">self.name = <i>"Pradeep"</i></span></div>
          <div><b>04</b><span className="indent-more">self.focus = <i>"AI + ML"</i></span></div>
          <div><b>05</b><span className="indent-more">self.building = <i>"what's next"</i></span></div>
          <div><b>06</b><span>&nbsp;</span></div>
          <div><b>07</b><span><em>while</em> <strong>learning</strong>:</span></div>
          <div><b>08</b><span className="indent">explore(<i>"new ideas"</i>)<span className="cursor" /></span></div>
        </div>
        <div className="code-card-bottom">
          <span><span className="status-dot" /> AVAILABLE TO LEARN</span>
          <span>PYTHON 3.12</span>
        </div>
      </div>
      <div className="float-chip chip-atom"><Atom size={17} /> AI / ML</div>
      <div className="float-chip chip-code"><Code2 size={16} /> BUILDING</div>
      <div className="visual-index">01 <span>/</span> 04</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(0);
  const [showTop, setShowTop] = useState(false);
  const [formStatus, setFormStatus] = useState("");
  const [isSending, setIsSending] = useState(false);
  const reduceMotion = useReducedMotion();
  const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  useEffect(() => {
    const updateScroll = () => setShowTop(window.scrollY > 560);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setFormStatus("");
    if (!contactEndpoint) {
      setFormStatus("The form is ready, but it needs an email service or backend endpoint before it can send.");
      return;
    }

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setIsSending(true);
    try {
      const response = await fetch(contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) {
        throw new Error(`Contact endpoint returned ${response.status}`);
      }
      form.reset();
      setFormStatus("Thanks for reaching out. Your message has been sent.");
    } catch (error) {
      console.error("Unable to send contact form:", error);
      setFormStatus("Your message couldn't be sent right now. Please try again later.");
    } finally {
      setIsSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);
  const hasLinkedIn = Boolean(profile.linkedin);
  const resumeAvailable = Boolean(profile.resumePath);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu} aria-label="Pradeep Aheri home">
            <span className="brand-mark">P<span>.</span></span>
            <span className="brand-name">pradeep<span>.aheri</span></span>
          </a>
          <div className={`nav-links${menuOpen ? " is-open" : ""}`}>
            {navigation.map(([label, href]) => (
              <a href={href} key={href} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>
        <div id="mobile-navigation" className={`mobile-menu${menuOpen ? " is-open" : ""}`}>
          {navigation.map(([label, href]) => (
            <a href={href} key={href} onClick={closeMenu}>{label}<ArrowUpRight size={15} /></a>
          ))}
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span /> OPEN TO LEARNING &amp; BUILDING</div>
            <p className="hero-intro">Hello, I&apos;m</p>
            <h1>Pradeep<br /><span>Aheri</span><i>.</i></h1>
            <p className="hero-headline">Aspiring AIML Engineer &amp; Developer</p>
            <div className="hero-role">
              <span className="role-dash" />
              <span key={activeRole} className="role-text">{roles[activeRole]}</span>
              <span className="role-context">in the making</span>
            </div>
            <p className="hero-description">
              I&apos;m an Artificial Intelligence and Machine Learning engineering student passionate about programming, problem-solving, and building intelligent solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowDownRight size={16} />
              </a>
              {resumeAvailable ? (
                <a className="button button-secondary" href={profile.resumePath} download>
                  Download resume <ArrowDown size={15} />
                </a>
              ) : (
                <button className="button button-secondary button-disabled" type="button" disabled title="Add your resume PDF to public/ to enable this download">
                  Download resume <ArrowDown size={15} />
                </button>
              )}
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              <SocialLink href={profile.github} label="GitHub profile"><Github size={17} /></SocialLink>
              {hasLinkedIn ? (
                <SocialLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={17} /></SocialLink>
              ) : (
                <span className="social-link social-placeholder" aria-label="LinkedIn profile URL not configured"><Linkedin size={17} /></span>
              )}
              <span className="hero-location">Bengaluru, India <span>↗</span></span>
            </div>
          </div>
          <HeroVisual />
          <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
          <div className="hero-side-note">PORTFOLIO — {new Date().getFullYear()}</div>
        </section>

        <section className="about section-wrap section-pad" id="about">
          <Reveal className="about-label">
            <span className="eyebrow">01 / A LITTLE ABOUT ME</span>
            <span className="about-monogram">PA<span>.</span></span>
          </Reveal>
          <Reveal className="about-content" delay={0.08}>
            <h2>Curiosity first.<br /><span>Code with purpose.</span></h2>
            <div className="about-bottom">
              <p>
                I&apos;m a first-year Artificial Intelligence and Machine Learning student at REVA University, Bengaluru. I&apos;m interested in how AI, machine learning, and thoughtful software can turn complex ideas into useful things.
              </p>
              <p>
                I enjoy exploring new technologies, developing practical projects, and strengthening my foundations one concept at a time. For me, every small build is a chance to learn something new.
              </p>
            </div>
          </Reveal>
        </section>

        <section className="education section-wrap section-pad" id="education">
          <Reveal>
            <SectionHeading
              eyebrow="02 / THE LEARNING PATH"
              title={<>Building my <span>foundation.</span></>}
              description="A strong engineering foundation, with plenty still to explore."
            />
          </Reveal>
          <Reveal className="education-card" delay={0.08}>
            <div className="education-icon"><GraduationCap size={24} /></div>
            <div className="education-main">
              <span className="card-kicker">UNDERGRADUATE · CURRENT</span>
              <h3>REVA University</h3>
              <p>B.Tech — Artificial Intelligence and Machine Learning</p>
              <span className="education-location">Bengaluru, Karnataka, India</span>
            </div>
            <div className="education-year"><span>YEAR 01</span><i>Currently pursuing</i></div>
            <div className="education-stamp"><Cpu size={24} /></div>
          </Reveal>
        </section>

        <section className="skills section-wrap section-pad" id="skills">
          <Reveal>
            <SectionHeading
              eyebrow="03 / MY TOOLKIT"
              title={<>Learning by <span>doing.</span></>}
              description="Tools I use today, alongside the areas I’m actively growing into."
            />
          </Reveal>
          <div className="skill-grid">
            {skillGroups.map(({ icon: Icon, title, items, tone }, index) => (
              <Reveal key={title} delay={index * 0.06}>
                <article className={`skill-card tone-${tone}`}>
                  <div className="skill-card-top">
                    <span className="skill-icon"><Icon size={18} /></span>
                    <span className="skill-number">0{index + 1}</span>
                  </div>
                  <h3>{title}</h3>
                  <div className="skill-tags">
                    {items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="projects section-wrap section-pad" id="projects">
          <Reveal className="projects-heading-row">
            <SectionHeading
              eyebrow="04 / SELECTED WORK"
              title={<>Ideas made <span>tangible.</span></>}
              description="A few projects and concepts I’ve explored along the way."
            />
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">
              More on GitHub <ArrowUpRight size={15} />
            </a>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.number} delay={(index % 2) * 0.08}>
                <article className={`project-card project-${index + 1}`}>
                  <div className="project-card-top">
                    <span className="project-number">{project.number} <span>/ 04</span></span>
                    <span className="project-mark" aria-hidden="true">
                      {index === 0 ? <Code2 size={19} /> : index === 1 ? <Layers3 size={19} /> : index === 2 ? <Cpu size={19} /> : <Atom size={19} />}
                    </span>
                  </div>
                  <span className="project-category">{project.category}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-bottom">
                    <div className="project-tags">
                      {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
                    </div>
                    {project.repository ? (
                      <a className="project-link" href={project.repository} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}>
                        <Github size={17} /><ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="project-link project-link-muted" aria-label="GitHub repository not provided"><Github size={17} /></span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="project-note"><span /> Repository links will appear here as projects are published.</p>
        </section>

        <section className="resume section-wrap">
          <Reveal className="resume-panel">
            <div className="resume-orb" aria-hidden="true"><MoveUpRight size={42} /></div>
            <div className="resume-copy">
              <span className="eyebrow">A WORK IN PROGRESS, JUST LIKE ME</span>
              <h2>My next chapter<br />is being written.</h2>
              <p>I&apos;m currently shaping my resume as I grow my skills and build more projects. Check back soon.</p>
            </div>
            {resumeAvailable ? (
              <a className="button button-primary" href={profile.resumePath} download>
                Download resume <ArrowDown size={15} />
              </a>
            ) : (
              <span className="resume-coming"><span /> ADD A RESUME PDF TO ENABLE DOWNLOAD</span>
            )}
          </Reveal>
        </section>

        <section className="contact section-wrap section-pad" id="contact">
          <Reveal>
            <SectionHeading
              eyebrow="05 / START A CONVERSATION"
              title={<>Have an idea?<br /><span>Let’s connect.</span></>}
              description="Always glad to connect with people who are curious about technology and what we can build."
            />
          </Reveal>
          <div className="contact-layout">
            <Reveal className="contact-aside">
              <div className="contact-card">
                <div className="contact-card-icon"><MessageCircle size={20} /></div>
                <h3>A good place to start.</h3>
                <p>Have a question, a project idea, or just want to say hello? Drop me a message.</p>
                <div className="contact-details">
                  <div className="contact-detail">
                    <span>EMAIL</span>
                    {profile.email ? (
                      <a href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={13} /></a>
                    ) : (
                      <span className="detail-placeholder">Email address to be added</span>
                    )}
                  </div>
                  <div className="contact-detail">
                    <span>BASED IN</span>
                    <p>Bengaluru, Karnataka, India</p>
                  </div>
                </div>
                <div className="contact-social-row">
                  <SocialLink href={profile.github} label="GitHub profile"><Github size={17} /></SocialLink>
                  {hasLinkedIn && <SocialLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={17} /></SocialLink>}
                </div>
              </div>
            </Reveal>
            <Reveal className="contact-form-wrap" delay={0.08}>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-row">
                  <label>
                    <span>Your name</span>
                    <input name="name" type="text" placeholder="Jane Smith" autoComplete="name" required maxLength={100} />
                  </label>
                  <label>
                    <span>Email address</span>
                    <input name="email" type="email" placeholder="jane@example.com" autoComplete="email" required maxLength={254} />
                  </label>
                </div>
                <label>
                  <span>Subject</span>
                  <input name="subject" type="text" placeholder="What would you like to talk about?" required maxLength={150} />
                </label>
                <label>
                  <span>Your message</span>
                  <textarea name="message" rows="4" placeholder="Tell me a little about it..." required maxLength={3000} />
                </label>
                <div className="form-submit-row">
                  <button className="button button-primary" type="submit" disabled={isSending}>
                    {isSending ? "Sending..." : "Send message"} <Send size={15} />
                  </button>
                  <span className="form-note">{contactEndpoint ? "Your details are only used to reply." : "Form requires a configured email service."}</span>
                </div>
                <p className="form-status" role="status" aria-live="polite">{formStatus}</p>
              </form>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand" href="#home">
            <span className="brand-mark">P<span>.</span></span>
            <span className="brand-name">pradeep<span>.aheri</span></span>
          </a>
          <p>Designed and developed with passion.</p>
          <div className="footer-socials">
            <SocialLink href={profile.github} label="GitHub profile"><Github size={17} /></SocialLink>
            {hasLinkedIn ? (
              <SocialLink href={profile.linkedin} label="LinkedIn profile"><Linkedin size={17} /></SocialLink>
            ) : (
              <span className="social-link social-placeholder" aria-label="LinkedIn profile URL not configured"><Linkedin size={17} /></span>
            )}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <span>MADE WITH INTENTION <span className="footer-heart">✳</span></span>
          <a href="#home">BACK TO TOP <ArrowUp size={13} /></a>
        </div>
      </footer>

      <button
        className={`back-to-top${showTop ? " is-visible" : ""}`}
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={17} />
      </button>
    </>
  );
}

export default App;
