import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock3,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  School,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import SchoolBrand from './SchoolBrand.jsx';
import {
  SCHOOL_EMAIL,
  SCHOOL_PHONE,
  SCHOOL_PROFILE,
  SCHOOL_TOWN,
  schoolNotices,
} from './school.js';
import { useFragmentNavigation, useScrollInsets } from './scroll.js';
import campusImage from './assets/northstar-campus-photo.webp';
import NorthstarPathway from './NorthstarPathway.jsx';
import './home.css';

const learningStages = [
  { title: 'Primary education', description: 'Build confidence in reading, writing, and mathematics through guided practice.', Icon: BookOpen },
  { title: 'Secondary education', description: 'Explore science, languages, and social studies through classwork and projects.', Icon: School },
  { title: 'Senior secondary', description: 'Discuss subject choices and next steps with the school office.', Icon: GraduationCap },
];

const schoolServices = [
  { href: '/calendar', label: 'School calendar', description: 'Term dates and upcoming events', Icon: CalendarDays },
  { href: '/student-corner', label: 'Student resources', description: 'Study planner and learning materials', Icon: BookOpen },
  { href: '/contact', label: 'School office', description: 'Office hours and directions', Icon: Phone },
];

const noticeMonth = new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' });
const publicSections = [
  { id: 'events', label: 'Notices' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'academics', label: 'Academics' },
  { id: 'about', label: 'About' },
  { id: 'corners', label: 'Resources' },
  { id: 'contact', label: 'Contact' },
];
const routeSections = new Map([
  ['/teacher-corner', 'corners'],
  ['/student-corner', 'corners'],
  ['/learning', 'corners'],
  ['/admissions', 'admissions'],
  ['/calendar', 'events'],
  ['/curriculum', 'academics'],
  ['/contact', 'contact'],
  ['/school-information', 'corners'],
]);

function useHomeScrollSpy(enabled, header) {
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    const sections = publicSections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)
      .reverse();
    let frame = 0;

    function update() {
      frame = 0;
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= root.scrollHeight - 2;
      const current = atBottom ? sections[0] : sections.find(section => section.getBoundingClientRect().top <= offset + 1);
      setActiveSection(current?.id ?? null);
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(header.current);
    observer.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    schedule();

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pageshow', schedule);
    };
  }, [enabled, header]);

  return activeSection;
}

export function PublicHeader({ route = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const header = useRef(null);
  const navigation = useRef(null);
  const toggle = useRef(null);
  const onHome = route === '/';
  useScrollInsets(header);
  useFragmentNavigation();
  const homeSection = useHomeScrollSpy(onHome, header);
  const activeSection = routeSections.get(route) ?? homeSection;
  const sectionPrefix = onHome ? '#' : '/#';

  useEffect(() => {
    if (!menuOpen) return;
    navigation.current?.querySelector('a')?.focus({ preventScroll: true });

    function handleOutsideClick(event) {
      if (!header.current?.contains(event.target)) setMenuOpen(false);
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        if (header.current?.contains(document.activeElement)) toggle.current?.focus({ preventScroll: true });
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  return (
    <header
      className="site-nav"
      ref={header}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }}
    >
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <div className="site-nav-inner">
        <SchoolBrand />

        <nav id="school-navigation" className="site-navigation" aria-label="Main navigation" data-open={menuOpen} ref={navigation}>
          {publicSections.map(({ id, label }) => (
            <a
              key={id}
              href={sectionPrefix + id}
              aria-current={id === activeSection ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="site-nav-actions">
          <a className="ui-button ui-primary site-portal-btn" href="/portal">
            Sign in <ArrowRight size={17} aria-hidden="true" />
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
        </div>
      </div>
    </header>
  );
}

export function PublicFooter() {
  return (
    <footer className="site-footer">
      <div className="site-section-inner site-footer-inner">
        <SchoolBrand />
        <nav className="site-footer-links" aria-label="School information">
          <a href="/admissions">Admissions</a>
          <a href="/calendar">Calendar</a>
          <a href="/curriculum">Curriculum</a>
          <a href="/contact">Contact</a>
          <a href="/school-information">Public information</a>
        </nav>
        <div className="site-footer-meta">
          <span>{SCHOOL_TOWN} · Demo school website</span>
          <a href={'mailto:' + SCHOOL_EMAIL}>Email the office</a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="school-site">
      <PublicHeader />
      <main id="main-content" tabIndex={-1}>
        <section className="site-hero" id="home" aria-labelledby="school-heading">
          <div className="hero-copy">
            <h1 id="school-heading">Northstar <span>International School</span></h1>
            <p>Find admissions information, school notices, and learning resources for your family.</p>
            <div className="hero-actions">
              <a className="ui-button ui-primary" href="/admissions">Explore admissions <ArrowRight size={18} aria-hidden="true" /></a>
              <a className="ui-button ui-outline" href="#events">School notices</a>
            </div>
            <ul className="hero-facts" aria-label="School profile">
              <li>{SCHOOL_PROFILE.board}</li>
              <li>{SCHOOL_PROFILE.grades}</li>
              <li><MapPin size={15} aria-hidden="true" /> {SCHOOL_TOWN}</li>
            </ul>
          </div>
          <figure className="hero-visual">
            <img className="hero-media" src={campusImage} width="1440" height="810" fetchPriority="high" alt="Tree-lined courtyard in front of a brick school building" />
            <span className="hero-opening-mark" aria-hidden="true"><School size={28} /><span>Northstar</span></span>
            <figcaption>Illustrative campus image</figcaption>
          </figure>
        </section>

        <nav className="site-services" aria-label="Family shortcuts">
          <ul className="site-section-inner">
            {schoolServices.map(({ href, label, description, Icon }) => (
              <li key={href}>
                <a href={href}>
                  <Icon size={22} aria-hidden="true" />
                  <span><strong>{label}</strong><small>{description}</small></span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-news">
          <div className="site-section-inner site-news-grid">
            <section className="site-notice-section" id="events" tabIndex={-1} aria-labelledby="notices-heading">
              <div className="site-section-heading-row">
                <div className="site-section-head">
                  <h2 id="notices-heading">School notices</h2>
                </div>
                <a className="ui-button ui-outline" href="/calendar"><CalendarDays size={17} aria-hidden="true" /> Full calendar</a>
              </div>
              <ul className="site-notices">
                {schoolNotices.map(notice => (
                  <li className="notice-row" key={notice.title}>
                    <time className="notice-date" dateTime={notice.date}>
                      <span aria-hidden="true"><strong>{Number(notice.date.slice(-2))}</strong>{noticeMonth.format(new Date(notice.date))}</span>
                      <span className="visually-hidden">{notice.dateLabel}</span>
                    </time>
                    <div>
                      <h3>{notice.title}</h3>
                      <p>{notice.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section className="site-admissions" id="admissions" tabIndex={-1} aria-labelledby="admissions-heading">
              <div className="site-section-head">
                <h2 id="admissions-heading">Admissions {SCHOOL_PROFILE.academicYear}</h2>
                <p className="site-status-label">{SCHOOL_PROFILE.admissionsStatus}</p>
                <p>Check entry grades, preparation steps, and how to ask the admissions team about a visit.</p>
              </div>
              <div className="site-admissions-actions">
                <a className="ui-button ui-primary" href="/admissions">
                  View admissions <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a href={'mailto:' + SCHOOL_EMAIL + '?subject=Admissions%20enquiry'}>Email the office</a>
              </div>
            </section>
          </div>
        </div>

        <section className="site-section soft-section" id="academics" tabIndex={-1} aria-labelledby="academics-heading">
          <div className="site-section-inner">
            <div className="site-section-heading-row">
              <div className="site-section-head">
                <h2 id="academics-heading">Academics</h2>
                <p>Learning opportunities for every stage.</p>
              </div>
              <a className="ui-button ui-outline" href="/curriculum">View curriculum <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="site-card-grid">
              {learningStages.map(({ title, description, Icon }) => (
                <article className="site-card" key={title}>
                  <span className="site-card-icon"><Icon size={22} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section" id="about" tabIndex={-1} aria-labelledby="about-heading">
          <div className="site-section-inner site-about">
            <div className="site-about-copy">
              <div className="site-section-head">
                <h2 id="about-heading">About Northstar</h2>
                <p>Northstar brings students, teachers, and families together through classroom learning and school activities.</p>
                <p>Find teaching teams in the faculty directory or help students prepare for classes with the resources below.</p>
              </div>
              <a className="ui-button ui-outline" href="/school-information">Public school information <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <NorthstarPathway />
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
            <a className="ui-button ui-outline" href="#events"><CalendarDays size={17} aria-hidden="true" /> School notices</a>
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
              <li><Phone size={21} aria-hidden="true" /><a href={SCHOOL_PROFILE.phoneHref}>{SCHOOL_PHONE}</a></li>
              <li><MapPin size={21} aria-hidden="true" /><span>{SCHOOL_PROFILE.address}</span></li>
              <li><Clock3 size={21} aria-hidden="true" /><span>{SCHOOL_PROFILE.officeHours}</span></li>
            </ul>
            <div className="site-contact-actions">
              <a className="ui-button ui-primary" href="/contact">Contact and directions <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="ui-button ui-outline" href="/school-information">Public information</a>
            </div>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
