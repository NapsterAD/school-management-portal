import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  School,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { SCHOOL_EMAIL, SCHOOL_NAME, SCHOOL_TOWN, schoolNotices } from './school.js';
import './home.css';

const learningStages = [
  { title: 'Primary education', description: 'Build confidence in reading, writing, and mathematics through guided practice.' },
  { title: 'Secondary education', description: 'Explore science, languages, and social studies through classwork and projects.' },
  { title: 'Senior secondary', description: 'Discuss subject choices and next steps with the school office.' },
];

export function PublicHeader({ route = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const toggle = useRef(null);
  const homePath = route === '/' ? '' : '/';
  const links = [
    { href: homePath + '#events', label: 'Notices' },
    { href: homePath + '#admissions', label: 'Admissions' },
    { href: homePath + '#about', label: 'About' },
    { href: '/teacher-corner', label: 'Faculty' },
    { href: '/student-corner', label: 'Student resources' },
    { href: homePath + '#contact', label: 'Contact' },
  ];

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        if (header.current?.contains(document.activeElement)) toggle.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  function followLink(event) {
    const hash = event.currentTarget.hash;
    if (menuOpen && hash && event.currentTarget.pathname === window.location.pathname) {
      document.getElementById(hash.slice(1))?.focus({ preventScroll: true });
    }
    setMenuOpen(false);
  }

  return (
    <header
      className="site-nav"
      ref={header}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <a className="site-skip-link" href="#main-content">Skip to main content</a>
      <a className="site-brand" href="/" aria-label={SCHOOL_NAME + ' home'}>
        <span className="site-brand-mark"><GraduationCap size={26} aria-hidden="true" /></span>
        <span><strong>Northstar</strong><small>International School</small></span>
      </a>

      <button
        className="site-menu-toggle"
        type="button"
        ref={toggle}
        aria-controls="school-navigation"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setMenuOpen(open => !open)}
      >
        {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
      </button>
      <nav id="school-navigation" className="site-navigation" aria-label="Main navigation" data-open={menuOpen}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} aria-current={route === href ? 'page' : undefined} onClick={followLink}>
            {label}
          </a>
        ))}
      </nav>
      <a className="site-portal-btn" href="/portal">
        Portal sign in <ArrowRight size={17} aria-hidden="true" />
      </a>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="site-footer">
      <span>{SCHOOL_NAME}</span>
      <span>{SCHOOL_TOWN} · Demo school website</span>
    </footer>
  );
}

export default function Home() {
  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    target?.scrollIntoView();
  }, []);

  return (
    <div className="school-site">
      <PublicHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="site-hero" id="home" aria-labelledby="school-heading">
          <div className="hero-copy">
            <span className="site-eyebrow">{SCHOOL_TOWN}</span>
            <h1 id="school-heading">{SCHOOL_NAME}</h1>
            <p>Find school notices, information for new families, and practical resources for students.</p>
            <div className="hero-actions">
              <a className="site-primary" href="#events">View school notices <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="site-outline" href="#admissions">Admissions enquiries</a>
            </div>
          </div>
        </section>

        <section className="site-section soft-section" id="events" tabIndex={-1} aria-labelledby="notices-heading">
          <div className="site-section-inner">
            <div className="site-section-head">
              <h2 id="notices-heading">School notices</h2>
              <p>Example dates and announcements for the demo school.</p>
            </div>
            <ul className="site-notices">
              {schoolNotices.map(notice => (
                <li className="notice-row" key={notice.title}>
                  <span className="site-card-icon"><CalendarDays size={21} aria-hidden="true" /></span>
                  <div>
                    <time dateTime={notice.date}>{notice.dateLabel}</time>
                    <h3>{notice.title}</h3>
                    <p>{notice.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="site-section" id="admissions" tabIndex={-1} aria-labelledby="admissions-heading">
          <div className="site-section-inner site-admissions">
            <div className="site-section-head">
              <h2 id="admissions-heading">Admissions enquiries</h2>
              <p>Ask the school office about available grades, application dates, or arranging a visit.</p>
            </div>
            <a className="site-primary" href={'mailto:' + SCHOOL_EMAIL + '?subject=Admissions%20enquiry'}>
              Email admissions <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="site-section soft-section" id="academics" tabIndex={-1} aria-labelledby="academics-heading">
          <div className="site-section-inner">
            <div className="site-section-head">
              <h2 id="academics-heading">Academics</h2>
              <p>Learning opportunities for every stage.</p>
            </div>
            <div className="site-card-grid">
              {learningStages.map(({ title, description }) => (
                <article className="site-card" key={title}>
                  <span className="site-card-icon"><BookOpen size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section" id="about" tabIndex={-1} aria-labelledby="about-heading">
          <div className="site-section-inner site-about">
            <div className="about-art" aria-hidden="true"><School size={88} /></div>
            <div className="site-section-head">
              <h2 id="about-heading">About Northstar</h2>
              <p>Northstar brings students, teachers, and families together through classroom learning and school activities.</p>
              <p>Find teaching teams in the faculty directory or help students prepare for classes with the resources below.</p>
            </div>
          </div>
        </section>

        <section className="site-section soft-section" id="corners" tabIndex={-1} aria-labelledby="resources-heading">
          <div className="site-section-inner">
            <div className="site-section-head">
              <h2 id="resources-heading">Faculty and student resources</h2>
            </div>
            <div className="site-card-grid site-resource-grid">
              <a className="site-card portal-card" href="/teacher-corner">
                <span className="site-card-icon"><Users size={22} aria-hidden="true" /></span>
                <h3>Faculty</h3>
                <p>Meet the sample teaching team and find the school office contact.</p>
                <strong>View faculty <ArrowRight size={16} aria-hidden="true" /></strong>
              </a>
              <a className="site-card portal-card" href="/student-corner">
                <span className="site-card-icon"><BookOpen size={22} aria-hidden="true" /></span>
                <h3>Student resources</h3>
                <p>Find school dates, a weekly study planner, and learning materials.</p>
                <strong>View student resources <ArrowRight size={16} aria-hidden="true" /></strong>
              </a>
              <a className="site-card portal-card" href="/learning">
                <span className="site-card-icon"><GraduationCap size={22} aria-hidden="true" /></span>
                <h3>Learning hub</h3>
                <p>Browse learning materials, practice work, and educational resources.</p>
                <strong>Open learning hub <ArrowRight size={16} aria-hidden="true" /></strong>
              </a>
            </div>
          </div>
        </section>

        <section className="site-section" id="achievements" tabIndex={-1} aria-labelledby="achievements-heading">
          <div className="site-section-inner achievement-callout">
            <Trophy size={35} aria-hidden="true" />
            <div>
              <h2 id="achievements-heading">School activities</h2>
              <p>Find dates for school events, sports, and community activities in the notices.</p>
            </div>
            <a className="site-outline" href="#events">School notices</a>
          </div>
        </section>

        <section className="site-section soft-section" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="site-section-inner">
            <div className="site-section-head">
              <h2 id="contact-heading">Contact the school office</h2>
              <p>Ask about admissions, school information, or help with the portal.</p>
            </div>
            <ul className="contact-items">
              <li><Mail size={21} aria-hidden="true" /><a href={'mailto:' + SCHOOL_EMAIL}>{SCHOOL_EMAIL}</a></li>
              <li><MapPin size={21} aria-hidden="true" /><span>{SCHOOL_TOWN}</span></li>
            </ul>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
