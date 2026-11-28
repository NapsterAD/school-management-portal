import React from 'react';
import { createRoot } from 'react-dom/client';

import Home, { PublicFooter, PublicHeader } from './Home.jsx';
import TeacherCorner from './TeacherCorner.jsx';
import StudentCorner from './StudentCorner.jsx';
import Learning from './Learning.jsx';
import Portal from './portal/Portal.jsx';
import { SCHOOL_NAME } from './school.js';

function NotFound() {
  return (
    <div className="school-site directory-page">
      <PublicHeader route="not-found" />
      <main id="main-content" tabIndex={-1}>
        <section className="directory-hero" aria-labelledby="not-found-heading">
          <div className="site-section-inner">
            <h1 id="not-found-heading">Page not found</h1>
            <p>Check the address or return to the school homepage.</p>
            <a className="directory-back" href="/">School homepage</a>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}

const routes = {
  '/': { component: Home, title: SCHOOL_NAME },
  '/teacher-corner': { component: TeacherCorner, title: 'Faculty' },
  '/student-corner': { component: StudentCorner, title: 'Student resources' },
  '/learning': { component: Learning, title: 'Learning hub' },
  '/portal': { component: Portal, title: 'School portal' },
};

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const { component: Page, title } = routes[path] ?? { component: NotFound, title: 'Page not found' };
document.title = path === '/' ? title : title + ' | ' + SCHOOL_NAME;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Page />
  </React.StrictMode>
);
