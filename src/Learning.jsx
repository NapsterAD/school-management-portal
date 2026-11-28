import React from 'react';
import { ArrowRight, BookOpen, ClipboardList, Download, LibraryBig } from 'lucide-react';
import DirectoryPage from './DirectoryPage.jsx';
import { DIKSHA_HOME, STUDY_PLANNER } from './resources.js';

const learningResources = [
  {
    title: 'Digital textbooks and lessons',
    description: 'Browse textbooks, activities, and educational videos by class or subject on DIKSHA.',
    Icon: LibraryBig,
    label: 'Explore DIKSHA',
    href: DIKSHA_HOME,
  },
  {
    title: 'Class assignments',
    description: 'Parents can sign in to see assigned homework and due dates.',
    Icon: ClipboardList,
    label: 'Open the school portal',
    href: '/portal',
  },
  {
    title: 'Weekly study planner',
    description: 'Make a revision plan, track tasks, and note questions to bring to class.',
    Icon: BookOpen,
    label: 'Download planner (TXT)',
    ...STUDY_PLANNER,
  },
];

export default function Learning() {
  return (
    <DirectoryPage
      route="/learning"
      id="learning-heading"
      title="Learning hub"
      description="Find materials, assignments, and study tools for the week ahead."
      icon={LibraryBig}
    >
      <section className="directory-content" aria-label="Study materials">
        <ul className="directory-grid">
          {learningResources.map(({ title, description, href, label, download, Icon }) => (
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
        <a className="directory-action" href="/student-corner">View all student resources <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
    </DirectoryPage>
  );
}
