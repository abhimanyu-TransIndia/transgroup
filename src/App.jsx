import { useMemo, useState } from 'react';
import './app.css';

/*
  TRANSINDIA GROUP — Vite + React corporate homepage.
  Image slots are labelled IMG ... for your asset handoff.
  Add licensed Bodoni MT and Nexa files under public/fonts (see app.css).
*/
const projects = [
  { name: 'TransIndia Meridian', location: 'Sion–Matunga, Mumbai', status: 'Ongoing', type: 'Residential', configuration: '2 BHK', image: 'IMG PROJECT 1' },
  { name: 'The Grandeur', location: 'Arumbakkam, Chennai', status: 'Ongoing', type: 'Residential', configuration: '3 BHK', image: 'IMG PROJECT 2' },
  { name: 'Golden Jubilee', location: 'Mumbai', status: 'Upcoming', type: 'Residential', configuration: '2 BHK', image: 'IMG PROJECT 3' },
  { name: 'Prince Tower', location: 'Dharavi, Mumbai', status: 'Completed', type: 'Residential', configuration: '1 BHK', image: 'IMG PROJECT 4' },
];

function ImagePlaceholder({ id, className = '', label = 'Replace with project photography' }) {
  return <div className={`image-placeholder ${className}`} role="img" aria-label={`${id}: ${label}`}>
    <span className="image-placeholder__circle" aria-hidden="true" />
    <span className="image-placeholder__id">{id}</span>
    <span className="image-placeholder__label">{label}</span>
  </div>;
}
function BrandMark() {
  return <a className="brand" href="#home" aria-label="TransIndia Group home">
    <img src="/logo.png" alt="" aria-hidden="true" className="brand__logo" />

  </a>;
}
function PlayIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.8v12.4L18 12 8 5.8Z" fill="currentColor" /></svg>; }
function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">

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
        className={`main-nav ${open ? 'main-nav--open' : ''}`}
        aria-label="Main navigation"
      >
        <a className="nav-link nav-link--active" href="#home" onClick={close}>Home</a>
        <a className="nav-link" href="#about" onClick={close}>About Us</a>
        <a className="nav-link" href="#projects" onClick={close}>Our Projects <i>⌄</i></a>
        <a className="nav-link" href="#lifestyle" onClick={close}>Lifestyle</a>
        <a className="nav-link" href="#insights" onClick={close}>Insights</a>
        <a className="nav-link" href="#contact" onClick={close}>Contact</a>
      </nav>

    </div>

  </header>;
}
function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  return <section className="hero" id="home">
    <ImagePlaceholder id="IMG HERO 1" className="hero__image" label="Full-bleed cinematic architecture / video poster" /><div className="hero__shade" />
    <div className="container hero__content"><p className="eyebrow">TransIndia Group</p><h1>A better<br />way to live<span>.</span></h1><p className="hero__intro">Creating enduring landmarks.<br />Elevating the art of living.</p>
      <button className="watch-story" onClick={() => setVideoOpen(true)}><span className="watch-story__play"><PlayIcon /></span>Watch our story</button>
    </div><div className="hero__bottom-line"><span />Timeless design. Enduring value.</div>
    {videoOpen && <div className="video-modal" role="dialog" aria-modal="true" aria-label="TransIndia brand film"><button className="video-modal__close" onClick={() => setVideoOpen(false)} aria-label="Close video">×</button><div className="video-modal__content"><span className="video-modal__play"><PlayIcon /></span><p className="eyebrow">TransIndia Group</p><h2>Our story, in motion.</h2><p>Replace this panel with your brand film video player or embedded video.</p><code>VIDEO URL / IMG HERO VIDEO</code></div></div>}
  </section>;
}
function ProjectFinder() {
  const [location, setLocation] = useState('All Locations'), [configuration, setConfiguration] = useState('Any Configuration'), [type, setType] = useState('All Types'), [status, setStatus] = useState('All Projects'), [query, setQuery] = useState(''), [showResults, setShowResults] = useState(false);
  const results = useMemo(() => projects.filter(p => (location === 'All Locations' || p.location.includes(location)) && (configuration === 'Any Configuration' || p.configuration === configuration) && (type === 'All Types' || p.type === type) && (status === 'All Projects' || p.status === status) && p.name.toLowerCase().includes(query.toLowerCase())), [location, configuration, type, status, query]);
  return <section className="finder-wrap" aria-label="Find your dream home"><div className="container"><div className="project-finder">
    <div className="project-finder__title"><span className="finder-icon">⌕</span><span>Find your<br />dream home</span></div>
    <label className="finder-field"><span>Location</span><select value={location} onChange={e => setLocation(e.target.value)}><option>All Locations</option><option>Mumbai</option><option>Sion–Matunga</option><option>Dharavi</option><option>Chennai</option><option>Arumbakkam</option></select></label>
    <label className="finder-field"><span>Configuration</span><select value={configuration} onChange={e => setConfiguration(e.target.value)}><option>Any Configuration</option><option>1 BHK</option><option>2 BHK</option><option>3 BHK</option><option>4 BHK</option></select></label>
    <label className="finder-field"><span>Property Type</span><select value={type} onChange={e => setType(e.target.value)}><option>All Types</option><option>Residential</option><option>Commercial</option></select></label>
    <label className="finder-field"><span>Project Status</span><select value={status} onChange={e => setStatus(e.target.value)}><option>All Projects</option><option>Ongoing</option><option>Upcoming</option><option>Completed</option></select></label>
    <button className="button button--gold finder-submit" onClick={() => { setShowResults(true); requestAnimationFrame(() => document.getElementById('finder-results').scrollIntoView({ behavior: 'smooth', block: 'nearest' })); }}>Explore projects <span>→</span></button>
  </div><div className={`finder-results ${showResults ? 'finder-results--open' : ''}`} id="finder-results"><div className="finder-results__top"><span>{results.length} matching {results.length === 1 ? 'project' : 'projects'}</span><input type="search" aria-label="Search project names" placeholder="Search by project name" value={query} onChange={e => setQuery(e.target.value)} /></div><div className="finder-results__list">{results.length ? results.map(p => <span key={p.name}>{p.name} <small>{p.status}</small></span>) : <span className="no-results">No matching projects. Try changing your filters.</span>}</div></div></div></section>;
}
function SectionHeading({ eyebrow, title, action, href = '#projects' }) { return <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>{action && <a className="text-link" href={href}>{action} <span>→</span></a>}</div>; }
function FeaturedProjects() { return <section className="section featured-section" id="projects"><div className="container"><SectionHeading eyebrow="Featured projects" title="Iconic living. Across cities." action="View all projects" /><div className="project-grid">{projects.map(p => <a className="project-card" href="#contact" key={p.name}><ImagePlaceholder id={p.image} className="project-card__image" label={`${p.name} exterior photograph`} /><span className={`status status--${p.status.toLowerCase()}`}>{p.status}</span><div className="project-card__content"><div><h3>{p.name}</h3><p>{p.location}</p></div><span className="round-arrow">↗</span></div></a>)}</div></div></section>; }
function Legacy() {
  const stats = [['15+', 'Years of excellence'], ['1,000+', 'Happy families'], ['1.2M', 'Sq. ft. delivered'], ['10M', 'Sq. ft. upcoming projects']];
  return <section className="legacy-section" id="about"><div className="container legacy-inner"><div className="legacy-copy"><p className="eyebrow">Our legacy</p><h2>Building a<br />better tomorrow.</h2><p>With a legacy of excellence, TransIndia Group continues to shape skylines and enrich lives.</p><a className="text-link" href="#about-details">Know more <span>→</span></a></div><div className="legacy-stats">{stats.map(([v, l]) => <div className="stat" key={l}><strong>{v}</strong><span>{l}</span></div>)}</div></div></section>;
}
function Lifestyle() { return <section className="lifestyle-section" id="lifestyle"><div className="lifestyle-image"><ImagePlaceholder id="IMG LIFESTYLE 1" label="Luxury residence / lifestyle photography" /></div><div className="lifestyle-copy"><p className="eyebrow">The TransIndia lifestyle</p><h2>More than a home.<br />A way of life.</h2><p>Thoughtfully designed spaces. Considered details. Experiences that make every day feel extraordinary.</p><a className="text-link" href="#projects">Explore lifestyle <span>→</span></a></div></section>; }
function Directors() {
  return (
    <section className="directors-section" id="leadership">
      <div className="container">

        <div className="directors-heading">
          <p className="eyebrow">The Leadership</p>
          <h2>Vision. Leadership. <span>Legacy.</span></h2>
        </div>

        <div className="director-single">

          <div className="director-single__image">
            <ImagePlaceholder
              id="IMG DIRECTOR 1"
              className="director-placeholder"
              label="Mr. Rajendra Rajan — Official portrait"
            />
          </div>

          <div className="director-single__content">
            <span className="director-single__number">01 / LEADERSHIP</span>

            <p className="eyebrow">The Man Behind The Vision</p>

            <h3>Mr. Rajendra<br />Rajan<span>.</span></h3>

            <p className="director-single__designation">
              Director, TransIndia Group
            </p>

            <span className="director-divider"></span>

            <p className="director-description">
              Guided by vision and a commitment to excellence,
              Mr. Rajendra Rajan represents the leadership behind
              TransIndia Group's journey of creating enduring
              landmarks and meaningful spaces.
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

function Vision() { return <section className="vision-section" id="about-details"><ImagePlaceholder id="IMG VISION 1" className="vision-image" label="Signature architecture / low-angle building photograph" /><div className="vision-shade" /><div className="container vision-content"><p className="eyebrow">Our vision</p><h2>Dream. Build. Inspire.</h2><p>At TransIndia, we believe in creating spaces that stand the test of time — for generations to come.</p><a className="text-link" href="#contact">About TransIndia <span>→</span></a></div></section>; }
function Insights() { return <section className="section insights-section" id="insights"><div className="container"><SectionHeading eyebrow="Perspectives & stories" title="Ideas that shape tomorrow." action="Explore insights" href="#insights" /><div className="insights-grid">{[['IMG INSIGHT 1', 'Architecture & design', 'Thoughtful spaces. Meaningful living.'], ['IMG INSIGHT 2', 'Our communities', 'Building more than landmarks.'], ['IMG INSIGHT 3', 'The details', 'The art of enduring quality.']].map(([id, eyebrow, title]) => <article className="insight-card" key={id}><ImagePlaceholder id={id} className="insight-card__image" label="Editorial photography" /><p className="eyebrow">{eyebrow}</p><h3>{title}</h3><a className="text-link" href="#contact">Read story <span>→</span></a></article>)}</div></div></section>; }
function Contact() {
  const [submitted, setSubmitted] = useState(false);
  return <section className="contact-section" id="contact"><div className="container contact-inner"><div className="contact-copy"><p className="eyebrow">Begin a conversation</p><h2>Let's find your<br />place in the story.</h2><p>Tell us what you're looking for. Our team will be happy to help you explore the possibilities.</p><a className="contact-email" href="mailto:info@transindiagroup.com">info@transindiagroup.com</a></div>
    <form className="contact-form" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}><div className="form-row"><label>Your name<input required name="name" placeholder="Full name" /></label><label>Phone number<input required name="phone" type="tel" placeholder="+91" /></label></div><label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label><label>I'm interested in<select name="interest" defaultValue=""><option value="" disabled>Select a project</option>{projects.map(p => <option key={p.name}>{p.name}</option>)}<option>General enquiry</option></select></label><label>Message<textarea name="message" rows="3" placeholder="Tell us a little about what you're looking for" /></label><button className="button button--gold" type="submit">Send enquiry <span>→</span></button>{submitted && <p className="form-success" role="status">Thank you. Connect this form to your CRM/API to receive submissions.</p>}<p className="form-note">By submitting, you agree to be contacted by TransIndia Group regarding your enquiry.</p></form>
  </div></section>;
}
function Footer() { return <footer className="site-footer"><div className="container footer-main"><div className="footer-brand"><BrandMark /><p>Creating enduring landmarks.<br />Elevating the art of living.</p></div><div className="footer-column"><h4>Explore</h4><a href="#about">About us</a><a href="#projects">Our projects</a><a href="#lifestyle">Lifestyle</a><a href="#insights">Insights</a></div><div className="footer-column"><h4>Get in touch</h4><a href="#contact">Contact us</a><a href="mailto:info@transindiagroup.com">Email us</a><a href="#contact">Enquire now</a></div><div className="footer-column footer-social"><h4>Follow TransIndia</h4><div><a href="#social" aria-label="Instagram">IG</a><a href="#social" aria-label="LinkedIn">in</a><a href="#social" aria-label="YouTube">YT</a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} TransIndia Group. All rights reserved.</span><div><a href="#privacy">Privacy policy</a><a href="#terms">Terms of use</a></div></div></footer>; }
export default function App() { return <><Header /><main><Hero /><ProjectFinder /><FeaturedProjects /><Legacy /> <Directors /> <Lifestyle /><Vision /><Insights /><Contact /></main><Footer /></>; }
