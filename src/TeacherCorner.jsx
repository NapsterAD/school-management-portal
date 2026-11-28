import React from 'react';
import { ArrowRight, GraduationCap, Mail } from 'lucide-react';
import { PublicFooter, PublicHeader } from './Home.jsx';
import { SCHOOL_EMAIL } from './school.js';
import './corners.css';

const faculty = [
  { name: 'Mr. Arjun Mehta', subject: 'Mathematics', responsibility: 'Class teacher · 8-A' },
  { name: 'Ms. Priya Sharma', subject: 'Science' },
  { name: 'Mrs. Neha Roy', subject: 'English' },
  { name: 'Mr. Kabir Das', subject: 'History' },
];

export default function TeacherCorner() {
  return (
    <div className="school-site directory-page">
      <PublicHeader route="/teacher-corner" />
      <main id="main-content" tabIndex={-1}>
        <section className="directory-hero" aria-labelledby="faculty-heading">
          <div className="site-section-inner">
            <a className="directory-back" href="/">School homepage</a>
            <h1 id="faculty-heading">Faculty</h1>
            <p>Meet the sample teaching team and find out who teaches each subject.</p>
          </div>
        </section>
        <section className="directory-content" aria-label="Teaching team">
          <ul className="directory-grid">
            {faculty.map(teacher => (
              <li className="directory-card" key={teacher.name}>
                <span className="site-card-icon"><GraduationCap size={22} aria-hidden="true" /></span>
                <h2>{teacher.name}</h2>
                <p className="directory-role">{teacher.subject}</p>
                {teacher.responsibility && <p>{teacher.responsibility}</p>}
              </li>
            ))}
          </ul>
          <div className="directory-contact">
            <Mail size={22} aria-hidden="true" />
            <div>
              <h2>Need to contact a teacher?</h2>
              <p>The school office can direct your enquiry to the right member of staff.</p>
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
