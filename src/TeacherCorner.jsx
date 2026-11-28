import React from 'react';
import { ArrowRight, Mail, Users } from 'lucide-react';
import DirectoryPage from './DirectoryPage.jsx';
import { SCHOOL_EMAIL } from './school.js';

const faculty = [
  { name: 'Mr. Arjun Mehta', initials: 'AM', subject: 'Mathematics', responsibility: 'Class teacher · 8-A' },
  { name: 'Ms. Priya Sharma', initials: 'PS', subject: 'Science' },
  { name: 'Mrs. Neha Roy', initials: 'NR', subject: 'English' },
  { name: 'Mr. Kabir Das', initials: 'KD', subject: 'History' },
];

export default function TeacherCorner() {
  return (
    <DirectoryPage
      route="/teacher-corner"
      id="faculty-heading"
      title="Faculty"
      description="Meet the teaching team and find the right contact for questions about your child’s class."
      icon={Users}
    >
      <section className="directory-content" aria-label="Teaching team">
        <ul className="directory-grid faculty-grid">
          {faculty.map(teacher => (
            <li className="directory-card" key={teacher.name}>
              <span className="directory-avatar" aria-hidden="true">{teacher.initials}</span>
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
    </DirectoryPage>
  );
}
