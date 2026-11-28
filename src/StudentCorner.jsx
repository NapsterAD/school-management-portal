import React from 'react';
import { ArrowRight, BookOpen, CalendarDays, Download, FileText, GraduationCap } from 'lucide-react';
import DirectoryPage from './DirectoryPage.jsx';
import { DIKSHA_HOME, STUDY_PLANNER } from './resources.js';
import { SCHOOL_EMAIL } from './school.js';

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
    ...STUDY_PLANNER,
    label: 'Download planner (TXT)',
    icon: FileText,
  },
  {
    title: 'Digital learning materials',
    description: 'Browse textbooks, videos, and activities by grade or subject on DIKSHA.',
    href: DIKSHA_HOME,
    label: 'Explore DIKSHA',
    icon: BookOpen,
  },
  {
    title: 'Learning hub',
    description: 'Find digital textbooks, your assignments, and study tools in one place.',
    href: '/learning',
    label: 'Open learning hub',
    icon: GraduationCap,
  },
];

export default function StudentCorner() {
  return (
    <DirectoryPage
      route="/student-corner"
      id="student-resources-heading"
      title="Student resources"
      description="Plan your week, find important dates, and choose learning materials for your next class."
      icon={GraduationCap}
    >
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
    </DirectoryPage>
  );
}
