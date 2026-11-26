import React from 'react';
import { createRoot } from 'react-dom/client';

import Home from './Home.jsx';
import TeacherCorner from './TeacherCorner.jsx';
import StudentCorner from './StudentCorner.jsx';
import Portal from './Portal.jsx';

const path = window.location.pathname.replace(/\/$/, '') || '/';

function App() {
  if (path === '/teacher-corner') {
    return <TeacherCorner />;
  }

  if (path === '/student-corner') {
    return <StudentCorner />;
  }

  if (path === '/portal') {
    return <Portal />;
  }

  return <Home />;
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);