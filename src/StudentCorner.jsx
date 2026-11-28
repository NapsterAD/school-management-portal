import React from 'react';
import { ArrowRight, BookOpen, CalendarDays, Download, FileText, GraduationCap } from 'lucide-react';
import { PublicFooter, PublicHeader } from './Home.jsx';
import { SCHOOL_EMAIL, SCHOOL_NAME } from './school.js';
import './corners.css';

const weeklyPlanner = [
  SCHOOL_NAME,
  'Weekly study planner',
  '',
  'Week of: ___________________',
  'My most important deadline: ___________________',
  '',
  'Choose one subject and one concrete goal for each study block.',
  'Day        | Subject       | Task or goal       | Done',
  'Monday     |               |                    | [ ]',
  'Tuesday    |               |                    | [ ]',
  'Wednesday  |               |                    | [ ]',
  'Thursday   |               |                    | [ ]',
  'Friday     |               |                    | [ ]',
  'Weekend    |               |                    | [ ]',
  '',
  'Questions to bring to class:',
  '__________________________________________________',
  '',
].join('\n');

const resources = [
  {
    title: 'School dates and notices',
    description: 'Check example dates for school events, timetable changes, and meetings.',
    href: '/#events',
    label: 'View school dates',
    icon: CalendarDays,
  },
  {
    title: 'Weekly study planner',
    description: 'Use this editable template to organise assignments and revision for the week.',
    href: 'data:text/plain;charset=utf-8,' + encodeURIComponent(weeklyPlanner),
    label: 'Download planner (TXT)',
    download: 'northstar-weekly-study-planner.txt',
    icon: FileText,
  },
  {
    title: 'Digital learning materials',
    description: 'Browse textbooks, videos, and activities by grade or subject on DIKSHA.',
    href: 'https://diksha.gov.in/',
    label: 'Explore DIKSHA',
    icon: BookOpen,
  },
  {
    title: 'Learning hub',
    description: 'Browse class-wise notes, practice assignments, study materials, and videos.',
    href: '/learning',
    label: 'Open learning hub',
    icon: GraduationCap,
  },
];

export default function StudentCorner() {
  return (
    <div className="school-site directory-page">
      <PublicHeader route="/student-corner" />
      <main id="main-content" tabIndex={-1}>
        <section className="directory-hero" aria-labelledby="student-resources-heading">
          <div className="site-section-inner">
            <a className="directory-back" href="/">School homepage</a>
            <h1 id="student-resources-heading">Student resources</h1>
            <p>Plan your week, find important dates, and choose learning materials for your next class.</p>
          </div>
        </section>
        <section className="directory-content" aria-label="Learning resources">
          <ul className="directory-grid">
            {resources.map(({ title, description, href, label, download, icon: Icon }) => (
              <li className="directory-card directory-resource" key={title}>
                <span className="site-card-icon"><Icon size={22} aria-hidden="true" /></span>
                <h2>{title}</h2>
                <p>{description}</p>
                <a className="directory-action" href={href} download={download}>
                  {label}
                  {download ? <Download size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
          <div className="directory-contact">
            <BookOpen size={22} aria-hidden="true" />
            <div>
              <h2>Need help finding a resource?</h2>
              <p>Ask the school office where to find a timetable, form, or class material.</p>
            </div>
            <a className="directory-action" href={'mailto:' + SCHOOL_EMAIL}>
              Email the school office <ArrowRight size={17} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
