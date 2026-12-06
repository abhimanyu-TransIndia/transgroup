import { useMemo, useState } from "react";
import "./app.css";

/*
  TRANSINDIA GROUP — Vite + React corporate homepage.
  Image slots are labelled IMG ... for your asset handoff.
  Add licensed Bodoni MT and Nexa files under public/fonts (see app.css).
*/

const projects = [
  {
    name: "TransIndia Meridian",
    location: "Sion–Matunga, Mumbai",
    status: "Ongoing",
    type: "Residential",
    configuration: "2 BHK",
    image: "Meridian_gate.jpg",
  },
  {
    name: "The Grandeur",
    location: "Arumbakkam, Chennai",
    status: "Ongoing",
    type: "Residential",
    configuration: "3 BHK",
    image: "grandeur_hero.webp",
  },
  {
    name: "Golden Jubilee",
    location: "Mumbai",
    status: "Upcoming",
    type: "Residential",
    configuration: "2 BHK",
    image: "golden-jubilee.jpg",
  },
  {
    name: "Prince Tower A-Wing",
    location: "Dharavi, 90 Feet Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "1,25,000 Sq.ft",
    floors: "G+22",
    configuration: "2 Bed Apartments",
    image: "PRINCE-TOWER-A-WING.jpg",
  },
  {
    name: "Prince Tower B-Wing",
    location: "Dharavi, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "1,50,000 Sq.ft",
    floors: "G+14",
    completionYear: "2021",
    image: "PRINCE-TOWER-B-WING.jpg",
  },
  {
    name: "Aakar Apartment",
    location: "Mira Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "29,000 Sq.ft",
    floors: "G+6",
    completionYear: "2005",
    image: "AAKAR-APARTMENT.jpg",
  },
  {
    name: "Prince Residency 1",
    location: "Sion, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "1,85,000 Sq.ft",
    floors: "G+16",
    completionYear: "2023",
    image: "prince-residency-1.webp",
  },
  {
    name: "Prince City",
    location: "Mira Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "30,000 Sq.ft",
    floors: "14 Floors",
    completionYear: "2007",
    image: "PRINCE-CITY.jpg",
  },
  {
    name: "Prince Plaza",
    location: "Mira Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "45,000 Sq.ft",
    floors: "G+7",
    completionYear: "2004",
    image: "PRINCE-PLAZA.jpg",
  },
  {
    name: "Prince Park",
    location: "Sion/Dharavi, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "2,00,000 Sq.ft",
    floors: "G+8",
    completionYear: "2014",
    image: "PRINCE-PARK.jpg",
  },
  {
    name: "Raviraj Palms",
    location: "Mira Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "1,50,000 Sq.ft",
    floors: "14 Floors",
    completionYear: "2009",
    image: "RAVIRAJ-PALMS.jpg",
  },
  {
    name: "Prince Regency",
    location: "Mira Road, Mumbai",
    status: "Completed",
    type: "Residential",
    constructionArea: "38,500 Sq.ft",
    floors: "G+7",
    completionYear: "2002",
    image: "PRINCE-REGENCY.jpg",
  },
];


function ImagePlaceholder({
  id,
  className = "",
  label = "Replace with project photography",
}) {
  return (
    <div
      className={`image-placeholder ${className}`}
      role="img"
      aria-label={`${id}: ${label}`}
    >
      <span className="image-placeholder__circle" aria-hidden="true" />
      <span className="image-placeholder__id">{id}</span>
      <span className="image-placeholder__label">{label}</span>
    </div>
  );
}
function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="TransIndia Group home">
      <img src="/logo.png" alt="" aria-hidden="true" className="brand__logo" />
    </a>
  );
}
function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5.8v12.4L18 12 8 5.8Z" fill="currentColor" />
    </svg>
  );
}
function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <BrandMark />

        <button
          className="mobile-menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>

        <nav
          className={`main-nav ${open ? "main-nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <a className="nav-link nav-link--active" href="#home" onClick={close}>
            Home
          </a>
          <a className="nav-link" href="#about" onClick={close}>
            About Us
          </a>
          <a className="nav-link" href="#projects" onClick={close}>
            Our Projects <i>⌄</i>
          </a>
          <a className="nav-link" href="#lifestyle" onClick={close}>
            Lifestyle
          </a>
          <a className="nav-link" href="#insights" onClick={close}>
            Insights
          </a>
          <a className="nav-link" href="#contact" onClick={close}>
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  return (
    <section className="hero" id="home">
      {/* <img src="Hero1.png" alt="" /> */}
      <div className="hero__shade" />
      <div className="container hero__content">
        <p className="eyebrow">TransIndia Group</p>
        <h1>
          Luxury Reimagined <br />
          <span>.</span>
        </h1>
        <p className="hero__intro">
          15+ Years of Excellence.
          <br />
          1.2 Million sq. ft. Delivered.
        </p>
        <button className="watch-story" onClick={() => setVideoOpen(true)}>
          <span className="watch-story__play">
            <PlayIcon />
          </span>
          Watch our story
        </button>
      </div>
      <div className="hero__bottom-line">
        <span />
        Timeless design. Enduring value.
      </div>
      {videoOpen && (
        <div
          className="video-modal"
          role="dialog"
          aria-modal="true"
          aria-label="TransIndia brand film"
        >
          <button
            className="video-modal__close"
            onClick={() => setVideoOpen(false)}
            aria-label="Close video"
          >
            ×
          </button>
          <div className="video-modal__content">
            <span className="video-modal__play">
              <PlayIcon />
            </span>
            <p className="eyebrow">TransIndia Group</p>
            <h2>Our story, in motion.</h2>
            <div className="video-modal__content">
              <video className="brand-video" controls autoPlay playsInline>
                <source src="/TransIndia_AV.webm" type="video/webm" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
function ProjectFinder() {
  const [location, setLocation] = useState("All Locations"),
    [configuration, setConfiguration] = useState("Any Configuration"),
    [type, setType] = useState("All Types"),
    [status, setStatus] = useState("All Projects"),
    [query, setQuery] = useState(""),
    [showResults, setShowResults] = useState(false);
  const results = useMemo(
    () =>
      projects.filter(
        (p) =>
          (location === "All Locations" || p.location.includes(location)) &&
          (configuration === "Any Configuration" ||
            p.configuration === configuration) &&
          (type === "All Types" || p.type === type) &&
          (status === "All Projects" || p.status === status) &&
          p.name.toLowerCase().includes(query.toLowerCase()),
      ),
    [location, configuration, type, status, query],
  );
  return (
    <section className="finder-wrap" aria-label="Find your dream home">
      <div className="container">
        <div className="project-finder">
          <div className="project-finder__title">
            <span className="finder-icon">⌕</span>
            <span>
              Find your
              <br />
              dream home
            </span>
          </div>
          <label className="finder-field">
            <span>Location</span>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            >
              <option>All Locations</option>
              <option>Mumbai</option>
              <option>Sion–Matunga</option>
              <option>Dharavi</option>
              <option>Chennai</option>
              <option>Arumbakkam</option>
            </select>
          </label>
          <label className="finder-field">
            <span>Configuration</span>
            <select
              value={configuration}
              onChange={(e) => setConfiguration(e.target.value)}
            >
              <option>Any Configuration</option>
              <option>1 BHK</option>
              <option>2 BHK</option>
              <option>3 BHK</option>
              <option>4 BHK</option>
            </select>
          </label>
          <label className="finder-field">
            <span>Property Type</span>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option>All Types</option>
              <option>Residential</option>
              <option>Commercial</option>
            </select>
          </label>
          <label className="finder-field">
            <span>Project Status</span>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option>All Projects</option>
              <option>Ongoing</option>
              <option>Upcoming</option>
              <option>Completed</option>
            </select>
          </label>
          <button
            className="button button--gold finder-submit"
            onClick={() => {
              setShowResults(true);
              requestAnimationFrame(() =>
                document
                  .getElementById("finder-results")
                  .scrollIntoView({ behavior: "smooth", block: "nearest" }),
              );
            }}
          >
            Explore projects <span>→</span>
          </button>
        </div>
        <div
          className={`finder-results ${showResults ? "finder-results--open" : ""}`}
          id="finder-results"
        >
          <div className="finder-results__top">
            <span>
              {results.length} matching{" "}
              {results.length === 1 ? "project" : "projects"}
            </span>
            <input
              type="search"
              aria-label="Search project names"
              placeholder="Search by project name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <div className="finder-results__list">
            {results.length ? (
              results.map((p) => (
                <span key={p.name}>
                  {p.name} <small>{p.status}</small>
                </span>
              ))
            ) : (
              <span className="no-results">
                No matching projects. Try changing your filters.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
function SectionHeading({ eyebrow, title, action, href = "#projects" }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {action && (
        <a className="text-link" href={href}>
          {action} <span>→</span>
        </a>
      )}
    </div>
  );
}

function FeaturedProjects() {
  const [showAll, setShowAll] = useState(false);

  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="section featured-section" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Featured projects"
          title="Iconic living. Across cities."
        />

        <div className="project-grid">
          {visibleProjects.map((p) => (
            <a className="project-card" href="#contact" key={p.name}>
              <img
                src={p.image}
                alt={`${p.name} exterior`}
                className="project-card__image"
              />

              <span className={`status status--${p.status.toLowerCase()}`}>
                {p.status}
              </span>

              <div className="project-card__content">
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.location}</p>
                </div>
                <span className="round-arrow">↗</span>
              </div>
            </a>
          ))}
        </div>

        {projects.length > 4 && (
          <div className="projects-more">
            <button
              className="projects-more__button"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "See More"}
              <span>{showAll ? "↑" : "↓"}</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Legacy() {
  const stats = [
    ["15+", "Years of excellence"],
    ["1,000+", "Happy families"],
    ["5.5M", "Sq. ft. Under Development"],
    ["10M", "Sq. ft. Upcoming projects"],
  ];
  return (
    <section className="legacy-section" id="about">
      <div className="container legacy-inner">
        <div className="legacy-copy">
          <p className="eyebrow">Our legacy</p>
          <h2>
            Building a<br />
            better tomorrow.
          </h2>
          <p>
            With a legacy of excellence, TransIndia Group continues to shape
            skylines and enrich lives.
          </p>
          <a className="text-link" href="#about-details">
            Know more <span>→</span>
          </a>
        </div>
        <div className="legacy-stats">
          {stats.map(([v, l]) => (
            <div className="stat" key={l}>
              <strong>{v}</strong>
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// testimonails and News

const testimonials = [
  {
    name: "Customer Name 1",
    detail: "TransIndia Meridian",
    image: "/images/testimonials/testimonial-1.jpg",
    video: "/videos/testimonial-1.mp4",
  },
  {
    name: "Customer Name 2",
    detail: "TransIndia Project",
    image: "/images/testimonials/testimonial-2.jpg",
    video: "/videos/testimonial-2.mp4",
  },
  {
    name: "Customer Name 3",
    detail: "TransIndia Project",
    image: "/images/testimonials/testimonial-3.jpg",
    video: "/videos/testimonial-3.mp4",
  },
];

function Testimonials() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="section testimonials-section" id="testimonials">
      <div className="container">
        <SectionHeading
          eyebrow="Client stories"
          title="Beyond homes. Building trust."
        />

        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <button
              className="testimonial-card"
              key={item.name}
              onClick={() => setActiveVideo(item.video)}
            >
              <img src={item.image} alt={item.name} />
              <span className="testimonial-play">▶</span>
              <div className="testimonial-info">
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="video-modal" role="dialog" aria-modal="true">
          <button
            className="video-modal__close"
            onClick={() => setActiveVideo(null)}
            aria-label="Close video"
          >
            ×
          </button>
          <video src={activeVideo} controls autoPlay />
        </div>
      )}
    </section>
  );
}



function CSR() {
  return (
    <section className="section csr-section" id="csr">
      <div className="container">

        <div className="csr-heading">
          <span className="eyebrow">Beyond Business · Corporate Social Responsibility</span>
          <h2>Giving Back. <span>Building Communities.</span></h2>
          <p>
            A commitment to making a difference, preserving heritage
            and creating a lasting impact beyond business.
          </p>
        </div>

        <div className="csr-feature">
          <div className="csr-image">
            <img
              src="csr.webp"
              alt="Kamal Haasan and Mr. Rajan"
            />
            <span className="csr-image-caption">
              A commitment to community and social impact
            </span>
          </div>

          <div className="csr-intro">
            <span className="csr-number">01 / OUR PHILOSOPHY</span>
            <h3>A Responsibility to Give Back</h3>
            <p>
              For Mr. Rajan, success carries a responsibility to give back.
              His philanthropic initiatives reflect a deep-rooted commitment
              to supporting communities and creating lasting social impact.
            </p>
          </div>
        </div>

        <div className="csr-pillars">

          <div className="csr-pillar">
            <span className="csr-number">02 / TIRUNELVELI</span>
            <h3>Preserving Heritage</h3>
            <p>
              In his hometown of Tirunelveli, Mr. Rajan has spearheaded
              the construction of a temple, creating a space for spiritual
              connection, cultural gatherings and community engagement.
            </p>
          </div>

          <div className="csr-pillar">
            <span className="csr-number">03 / MUMBAI</span>
            <h3>Building Bridges Through Faith</h3>
            <p>
              His philanthropic efforts extend to Mumbai, where he played
              a pivotal role in the construction of a church — reflecting
              the values of unity, hope and harmony across communities.
            </p>
          </div>

          <div className="csr-pillar csr-pillar--highlight">
            <span className="csr-number">04 / OUR BELIEF</span>
            <h3>Creating a Lasting Impact</h3>
            <p>
              Guided by the belief that meaningful progress is shared,
              Mr. Rajan continues to support initiatives that uplift
              communities, preserve cultural values and inspire a spirit
              of giving.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}




const newsArticles = [
  {
    publication: "Publication Name",
    date: "December 2026",
    image: "/images/news/news-1.jpg",
    link: "#",
  },
  {
    publication: "Publication Name",
    date: "November 2026",
    image: "/images/news/news-2.jpg",
    link: "#",
  },
  {
    publication: "Publication Name",
    date: "October 2026",
    image: "/images/news/news-3.jpg",
    link: "#",
  },
];

function InTheNews() {
  return (
    <section className="section news-section" id="news">
      <div className="container">
        <SectionHeading
          eyebrow="Media & recognition"
          title="TransIndia in the news."
        />

        <div className="news-grid">
          {newsArticles.map((article, index) => (
            <a
              href={article.link}
              className="news-card"
              key={index}
              target="_blank"
              rel="noreferrer"
            >
              <div className="news-card__image">
                <img src={article.image} alt={article.publication} />
              </div>
              <div className="news-card__info">
                <span>{article.publication}</span>
                <p>{article.date}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}










function Lifestyle() {
  return (
    <section className="lifestyle-section" id="lifestyle">
      <div className="lifestyle-image">
        <ImagePlaceholder
          id="IMG LIFESTYLE 1"
          label="Luxury residence / lifestyle photography"
        />
      </div>
      <div className="lifestyle-copy">
        <p className="eyebrow">The TransIndia lifestyle</p>
        <h2>
          More than a home.
          <br />A way of life.
        </h2>
        <p>
          Thoughtfully designed spaces. Considered details. Experiences that
          make every day feel extraordinary.
        </p>
        <a className="text-link" href="#projects">
          Explore lifestyle <span>→</span>
        </a>
      </div>
    </section>
  );
}
function Directors() {
  return (
    <section className="directors-section" id="leadership">
      <div className="container">
        <div className="directors-heading">
          <p className="eyebrow">The Leadership</p>
          <h2>
            Vision. Leadership. <span>Legacy.</span>
          </h2>
        </div>

        <div className="director-single">
          <div className="director-single__image">
            <img src="rr.jpg" alt="" />
          </div>

          <div className="director-single__content">
            <span className="director-single__number">01 / LEADERSHIP</span>

            <p className="eyebrow">The Man Behind The Vision</p>

            <h3>
              Mr. Rajendra
              <br />
              Rajan<span>.</span>
            </h3>

            <p className="director-single__designation">
              Director, TransIndia Group
            </p>

            <span className="director-divider"></span>

            <p className="director-description">
              Guided by vision and a commitment to excellence, Mr. Rajendra
              Rajan represents the leadership behind TransIndia Group's journey
              of creating enduring landmarks and meaningful spaces.
            </p>

            <a href="#contact" className="text-link">
              Connect with us <span>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Vision() {
  return (
    <section className="vision-section" id="about-details">
      <ImagePlaceholder
        id="IMG VISION 1"
        className="vision-image"
        label="Signature architecture / low-angle building photograph"
      />
      <div className="vision-shade" />
      <div className="container vision-content">
        <p className="eyebrow">Our vision</p>
        <h2>Dream. Build. Inspire.</h2>
        <p>
          At TransIndia, we believe in creating spaces that stand the test of
          time — for generations to come.
        </p>
        <a className="text-link" href="#contact">
          About TransIndia <span>→</span>
        </a>
      </div>
    </section>
  );
}
function Insights() {
  return (
    <section className="section insights-section" id="insights">
      <div className="container">
        <SectionHeading
          eyebrow="Perspectives & stories"
          title="Ideas that shape tomorrow."
          action="Explore insights"
          href="#insights"
        />
        <div className="insights-grid">
          {[
            [
              "IMG INSIGHT 1",
              "Architecture & design",
              "Thoughtful spaces. Meaningful living.",
            ],
            [
              "IMG INSIGHT 2",
              "Our communities",
              "Building more than landmarks.",
            ],
            ["IMG INSIGHT 3", "The details", "The art of enduring quality."],
          ].map(([id, eyebrow, title]) => (
            <article className="insight-card" key={id}>
              <ImagePlaceholder
                id={id}
                className="insight-card__image"
                label="Editorial photography"
              />
              <p className="eyebrow">{eyebrow}</p>
              <h3>{title}</h3>
              <a className="text-link" href="#contact">
                Read story <span>→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return (
    <section className="contact-section" id="contact">
      <div className="container contact-inner">
        <div className="contact-copy">
          <p className="eyebrow">Begin a conversation</p>
          <h2>
            Let's find your
            <br />
            place in the story.
          </h2>
          <p>
            Tell us what you're looking for. Our team will be happy to help you
            explore the possibilities.
          </p>
          <a className="contact-email" href="mailto:info@transindiagroup.com">
            info@transindiagroup.com
          </a>
        </div>
        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
        >
          <div className="form-row">
            <label>
              Your name
              <input required name="name" placeholder="Full name" />
            </label>
            <label>
              Phone number
              <input required name="phone" type="tel" placeholder="+91" />
            </label>
          </div>
          <label>
            Email address
            <input
              required
              name="email"
              type="email"
              placeholder="you@example.com"
            />
          </label>
          <label>
            I'm interested in
            <select name="interest" defaultValue="">
              <option value="" disabled>
                Select a project
              </option>
              {projects.map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
              <option>General enquiry</option>
            </select>
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows="3"
              placeholder="Tell us a little about what you're looking for"
            />
          </label>
          <button className="button button--gold" type="submit">
            Send enquiry <span>→</span>
          </button>
          {submitted && (
            <p className="form-success" role="status">
              Thank you. Connect this form to your CRM/API to receive
              submissions.
            </p>
          )}
          <p className="form-note">
            By submitting, you agree to be contacted by TransIndia Group
            regarding your enquiry.
          </p>
        </form>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <BrandMark />
          <p>
            Creating enduring landmarks.
            <br />
            Elevating the art of living.
          </p>
        </div>
        <div className="footer-column">
          <h4>Explore</h4>
          <a href="#about">About us</a>
          <a href="#projects">Our projects</a>
          <a href="#lifestyle">Lifestyle</a>
          <a href="#insights">Insights</a>
        </div>
        <div className="footer-column">
          <h4>Get in touch</h4>
          <a href="#contact">Contact us</a>
          <a href="mailto:info@transindiagroup.com">Email us</a>
          <a href="#contact">Enquire now</a>
        </div>
        <div className="footer-column footer-social">
          <h4>Follow TransIndia</h4>
          <div>
            <a href="#social" aria-label="Instagram">
              IG
            </a>
            <a href="#social" aria-label="LinkedIn">
              in
            </a>
            <a href="#social" aria-label="YouTube">
              YT
            </a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} TransIndia Group. All rights reserved.
        </span>
        <div>
          <a href="#privacy">Privacy policy</a>
          <a href="#terms">Terms of use</a>
        </div>
      </div>
    </footer>
  );
}
export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectFinder />
        <FeaturedProjects />
        <Legacy /> <Directors /> <Lifestyle /> <InTheNews /> <Testimonials /> <CSR />
        <Vision />
        <Insights />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
