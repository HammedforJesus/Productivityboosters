import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

const focusAreas = [
  {
    number: "01",
    title: "Human capital development",
    description:
      "We equip people with the mindset, skills, and character to become productive, responsible, and value-adding members of society.",
    detail: "Rooted in community, character, and responsibility.",
  },
  {
    number: "02",
    title: "Performance management",
    description:
      "We help organizations and teams strengthen productivity, accountability, leadership, and workplace effectiveness.",
    detail: "Practical models shaped for our African context.",
  },
  {
    number: "03",
    title: "Youth empowerment",
    description:
      "We mentor and empower young people to discover purpose, build capacity, and make positive contributions to society.",
    detail: "Reclaiming African identity and confidence.",
  },
  {
    number: "04",
    title: "Peace building",
    description:
      "We promote dialogue, reconciliation, and peaceful coexistence in families, schools, workplaces, and communities.",
    detail: "Inspired by indigenous traditions and communal wisdom.",
  },
];

const projects = [
  {
    label: "Flagship initiative",
    title: "The Good Boys Project",
    subtitle: "Redefining the concept of manhood",
    description:
      "A mentorship and values-based initiative for teenage boys. Through school outreaches, boot camps, and training, we champion character, responsibility, self-control, respect for women, leadership, and purpose.",
    tone: "project-card--green",
    mark: "GB",
  },
  {
    label: "Teenagers as stakeholders",
    title: "Healthy Choices, Strong Voices",
    subtitle: "Raising teenagers as changemakers",
    description:
      "We equip teenagers to make healthy choices and influence their peers for good, building the confidence to stand strong against drug abuse, cultism, violence, internet fraud, and other harmful pressures.",
    tone: "project-card--gold",
    mark: "HV",
  },
];

const galleryLinks = [
  {
    title: "21st Century Youth Leadership Summit",
    url: "https://eazylifephotography.pixieset.com/21stcenturyyouthleadershipsummit/",
  },
  {
    title: "Healthy Choices, Strong Voices — Oyo State",
    url: "https://tdyn.pixieset.com/healthyvoicesstrongvoicesoyostate1/",
  },
];

function ArrowIcon({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 20 20"
    >
      <path
        d="M4.167 10h11.666M10 4.167 15.833 10 10 15.833"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function Brand({ compact = false }) {
  return (
    <a
      aria-label="Productivity Boosters Services home"
      className={`brand ${compact ? "brand--compact" : ""}`}
      href="#home"
    >
      <img alt="" className="brand__logo" src="/brand-logo.jpeg" />
      <span className="brand__name">
        <strong>Productivity Boosters</strong>
        <span>Services</span>
      </span>
    </a>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["About", "#about"],
    ["Our work", "#focus"],
    ["Projects", "#projects"],
    ["Founder", "#founder"],
    ["Impact", "#impact"],
    ["Support", "#support"],
  ];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
        </button>
        <nav
          aria-label="Main navigation"
          className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}
        >
          {links.map(([label, href]) => (
            <a href={href} key={label} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="nav-cta"
            href="#gallery"
            onClick={() => setMenuOpen(false)}
          >
            See our impact <ArrowIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <img
        alt="Youth leadership summit participants gathered for Productivity Boosters Services"
        className="hero-photo"
        src="/DSC_4345.jpg"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow eyebrow--light">
            <span className="eyebrow-dot" />
            Rooted in Africa. Built for the future.
          </p>
          <h1>
            Building people.
            <br />
            <em>Transforming</em>
            <br />
            communities.
          </h1>
          <p className="hero-intro">
            Raising a new generation of productive, peaceful, and purpose-driven
            people through homegrown knowledge and practical action.
          </p>
          <div className="hero-actions">
            <a className="button button--lime" href="#about">
              Discover our story <ArrowIcon />
            </a>
            <a className="text-link text-link--light" href="#projects">
              Explore our projects
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-number">15+</span>
            <span>
              years of building
              <br />
              people and communities
            </span>
          </div>
        </div>
      </div>
      <div className="hero-photo-label">
        <span>Real people.</span>
        <strong>Real impact.</strong>
      </div>
      <a className="hero-scroll" href="#about">
        <span>Scroll to explore</span>
        <span className="scroll-line" />
      </a>
    </section>
  );
}

function SectionHeading({ eyebrow, title, children, centered = false }) {
  return (
    <div className={`section-heading ${centered ? "section-heading--center" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {children && <div className="section-heading__body">{children}</div>}
    </div>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container about-grid">
        <div className="about-aside">
          <div className="about-photo-wrap">
            <img
              alt="Young people participating in a Productivity Boosters youth program"
              className="about-photo"
              src="/DSC_4317.jpg"
            />
            <div className="about-photo-caption">Preparing minds.<br />Shaping futures.</div>
          </div>
          <div className="about-stat">
            <span>2009</span>
            <p>Founded with a belief in every person’s potential.</p>
          </div>
        </div>
        <div className="about-content">
          <SectionHeading eyebrow="Who we are" title="Failure is not final.">
            <p>
              Productivity Boosters Services was founded in 2009 by Dr. Fortune
              Afatakpa and is duly incorporated with the Corporate Affairs
              Commission (CAC), Nigeria.
            </p>
          </SectionHeading>
          <p>
            The organization was born out of a deeply personal experience.
            Having faced failures, setbacks, and difficult seasons in life, Dr.
            Afatakpa made a deliberate decision not to waste his pain. He
            transformed his lessons and recovery journey into a message of hope
            and a practical tool for people facing similar challenges.
          </p>
          <p>
            We exist to prove that every person, no matter their background or
            past mistakes, can be rebuilt, empowered, and made productive.
          </p>
          <div className="decolonisation-note">
            <span className="note-icon" aria-hidden="true">✳</span>
            <div>
              <h3>African-centred by conviction</h3>
              <p>
                We believe Africa cannot be developed with borrowed minds. We
                champion indigenous wisdom and homegrown solutions, engaging
                global knowledge critically and on our own terms.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Purpose() {
  return (
    <section className="purpose-section">
      <div className="container purpose-grid">
        <article className="purpose-card">
          <div className="purpose-index">01 / OUR VISION</div>
          <h2>A generation grounded in identity and free to think.</h2>
          <p>
            To raise productive, peaceful, and purpose-driven African people
            who transform their families, organizations, and society with
            homegrown knowledge and solutions.
          </p>
        </article>
        <article className="purpose-card purpose-card--mission">
          <div className="purpose-index">02 / OUR MISSION</div>
          <h2>Turn lessons into lasting change.</h2>
          <p>
            To turn personal failures into life lessons, develop human capital,
            empower youth, and build peaceful communities through training,
            mentorship, and advocacy.
          </p>
        </article>
      </div>
    </section>
  );
}

function FocusAreas() {
  return (
    <section className="section focus-section" id="focus">
      <div className="container">
        <div className="focus-top">
          <SectionHeading
            eyebrow="What we do"
            title="Practical work. Lasting impact."
          >
            <p>
              We work with individuals, organizations, schools, faith-based
              groups, and communities to unlock human potential and promote
              peaceful, productive living.
            </p>
          </SectionHeading>
          <span className="focus-years">15<span>+</span><small>years of service</small></span>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.number}>
              <div className="focus-card__top">
                <span>{area.number}</span>
                <ArrowIcon />
              </div>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <div className="focus-card__detail">{area.detail}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Where it comes to life"
          title="Projects that prepare the next generation."
        >
          <p>
            We meet young people where they are and help them shape who they
            can become.
          </p>
        </SectionHeading>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              className={`project-card ${project.tone}`}
              key={project.title}
            >
              <img
                alt={project.title}
                className="project-card__photo"
                src={index === 0 ? "/DSC_4373.jpg" : "/DSC_4334.jpg"}
              />
              <div className="project-card__shade" />
              <div className="project-card__top">
                <span className="project-label">{project.label}</span>
                <span className="project-mark" aria-hidden="true">
                  {project.mark}
                </span>
              </div>
              <div className="project-card__copy">
                <p className="project-subtitle">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
              </div>
              <a className="project-link" href="#gallery">
                See the work <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="founder-section" id="founder">
      <div className="container founder-grid">
        <div className="founder-art">
          <img
            alt="Dr. Fortune Afatakpa, Founder of Productivity Boosters Services"
            src="/founder.jpeg"
          />
          <div className="founder-art__caption">
            <span>Founder &amp; human capital development expert</span>
            <b>Dr. Fortune Afatakpa</b>
          </div>
        </div>
        <div className="founder-copy">
          <p className="eyebrow eyebrow--light">The person behind the purpose</p>
          <h2>Meet Dr. Fortune Afatakpa.</h2>
          <p>
            Founder of Productivity Boosters Services, Dr. Afatakpa is a human
            capital development expert, youth mentor, and peace-building
            advocate. He is passionate about helping people rise from failure
            to productivity.
          </p>
          <p>
            A strong proponent of the decolonisation of knowledge, he champions
            African-centred perspectives, indigenous wisdom, and homegrown
            solutions that reflect our realities and values.
          </p>
          <p className="founder-belief">
            “It is better to prepare a child than to repair an adult.”
          </p>
          <span className="founder-signature">Dr. Fortune Afatakpa</span>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const moments = [
    ["/DSC_3955.jpg", "Preparing young leaders"],
    ["/DSC_3992.jpg", "A new generation in focus"],
    ["/DSC_4319.jpg", "Voices from the community"],
  ];

  return (
    <section className="section gallery-section" id="gallery">
      <div className="container">
        <div className="gallery-heading">
          <div>
            <p className="eyebrow">Moments that move us forward</p>
            <h2>See our work in action.</h2>
          </div>
          <p>
            Explore photographs from our youth leadership and community
            initiatives.
          </p>
        </div>
        <div className="photo-gallery">
          {moments.map(([src, caption], index) => (
            <figure className={`photo-moment photo-moment--${index + 1}`} key={src}>
              <img alt={caption} src={src} />
              <figcaption><span>0{index + 1}</span>{caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="gallery-links">
          {galleryLinks.map((gallery, index) => (
            <a
              className="gallery-link"
              href={gallery.url}
              key={gallery.url}
              rel="noreferrer"
              target="_blank"
            >
              <span className="gallery-link__number">0{index + 1}</span>
              <span>{gallery.title}</span>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Impact() {
  const impacts = [
    ["15+", "Years of service"],
    ["2", "Signature youth projects"],
    ["1,000+", "Lives reached through trainings and outreach"],
    ["2009", "Year founded"],
  ];

  return (
    <section className="impact-section" id="impact">
      <div className="container impact-grid">
        {impacts.map(([number, label]) => (
          <article className="impact-stat" key={label}>
            <strong>{number}</strong>
            <span>{label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function Support() {
  return (
    <section className="support-section" id="support">
      <div className="container support-grid">
        <div className="support-copy">
          <p className="eyebrow eyebrow--light">Invest in possibility</p>
          <h2>Your support helps prepare the next generation.</h2>
          <p>
            Partner with Productivity Boosters Services to expand youth mentorship,
            leadership training, school outreach, and community peace-building
            initiatives across Nigeria and beyond.
          </p>
        </div>
        <div className="support-actions">
          <a className="support-card" href="mailto:info@productivityservices.com?subject=Donation%20to%20Productivity%20Boosters%20Services">
            <span className="support-card__number">01</span>
            <div>
              <h3>Make a donation</h3>
              <p>Fund a child-focused programme, workshop, or community outreach.</p>
            </div>
            <ArrowIcon />
          </a>
          <a className="support-card" href="mailto:info@productivityservices.com?subject=Partnership%20and%20Sponsorship%20Enquiry">
            <span className="support-card__number">02</span>
            <div>
              <h3>Become a sponsor</h3>
              <p>Support a project, event, school partnership, or annual initiative.</p>
            </div>
            <ArrowIcon />
          </a>
          <a className="support-card" href="https://wa.me/2348060397063" rel="noreferrer" target="_blank">
            <span className="support-card__number">03</span>
            <div>
              <h3>Talk to us on WhatsApp</h3>
              <p>Contact the team directly for donations, partnerships, or participation.</p>
            </div>
            <ArrowIcon />
          </a>
          <div className="support-bank">
            <span>Direct bank transfer</span>
            <strong>3053565614</strong>
            <p>First Bank <b>•</b> Fortune Afatakpa</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <Brand compact />
        <div className="footer-contact">
          <a href="mailto:info@productivityservices.com">info@productivityservices.com</a>
          <a href="https://wa.me/2348060397063" rel="noreferrer" target="_blank">+234 806 039 7063</a>
          <span>Ibadan, Oyo State</span>
        </div>
        <div className="footer-socials" aria-label="Social media links">
          <a href="https://www.instagram.com/productivity_boosters_services" rel="noreferrer" target="_blank">Instagram</a>
          <a href="https://www.facebook.com/productivity_boosters_services" rel="noreferrer" target="_blank">Facebook</a>
          <a href="https://www.tiktok.com/@productivity_boosters_services" rel="noreferrer" target="_blank">TikTok</a>
        </div>
        <a className="back-top" href="#home">
          Back to top <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Productivity Boosters Services</span>
        <span>Rooted in African wisdom. Open to the world.</span>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Purpose />
        <FocusAreas />
        <Projects />
        <Founder />
        <Gallery />
        <Impact />
        <Support />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
