import React from 'react';
import { createRoot } from 'react-dom/client';
import { Compass } from 'lucide-react';
import './style.css';

import Home from './Home.jsx';
import DirectoryPage from './DirectoryPage.jsx';
import TeacherCorner from './TeacherCorner.jsx';
import StudentCorner from './StudentCorner.jsx';
import Learning from './Learning.jsx';
import {
  AdmissionsPage,
  CalendarPage,
  ContactPage,
  CurriculumPage,
  SchoolInformationPage,
} from './PublicPages.jsx';
import Portal from './portal/Portal.jsx';
import OperationsSuite from './suite/OperationsSuite.jsx';
import OperationsDocument from './suite/OperationsDocument.jsx';
import ErrorBoundary from './ErrorBoundary.jsx';
import { SCHOOL_NAME } from './school.js';
import './motion.css';

function NotFound() {
  return (
    <DirectoryPage
      route="not-found"
      id="not-found-heading"
      title="Page not found"
      description="Check the address or use the site navigation to find the page you need."
      icon={Compass}
    />
  );
}

const routes = {
  '/': { component: Home, title: SCHOOL_NAME },
  '/teacher-corner': { component: TeacherCorner, title: 'Faculty' },
  '/student-corner': { component: StudentCorner, title: 'Student resources' },
  '/learning': { component: Learning, title: 'Learning hub' },
  '/admissions': { component: AdmissionsPage, title: 'Admissions' },
  '/calendar': { component: CalendarPage, title: 'School calendar' },
  '/curriculum': { component: CurriculumPage, title: 'Curriculum' },
  '/contact': { component: ContactPage, title: 'Contact' },
  '/school-information': { component: SchoolInformationPage, title: 'Public school information' },
  '/portal': { component: Portal, title: 'School portal' },
  '/operations': { component: OperationsSuite, title: 'Operations prototype' },
  '/operations-document': { component: OperationsDocument, title: 'Operations document' },
};

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const { component: Page, title } = routes[path] ?? { component: NotFound, title: 'Page not found' };
document.title = path === '/' ? title : title + ' | ' + SCHOOL_NAME;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <Page />
    </ErrorBoundary>
  </React.StrictMode>
);
