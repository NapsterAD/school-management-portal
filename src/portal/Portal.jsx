import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight, Bell, BookOpen, CalendarCheck, CheckCircle2, GraduationCap,
  LayoutDashboard, LogOut, Megaphone, Menu, Plus, School, Search, Users, Wallet, X,
} from 'lucide-react';
import '../style.css';
import PortalLogin from './Login.jsx';
import PortalDialog from './PortalDialog.jsx';
import PortalAttendance from './Attendance.jsx';
import { Fees, ParentOverview, TeacherOverview } from './Dashboards.jsx';
import {
  DEMO_CLASS_ID, formatAttendanceDate, getAttendanceSummary, getParentAttendance, getSchoolDate,
} from './attendance.js';
import { readPortalData, STORAGE_KEY, writePortalData } from './portalData.js';
import { SCHOOL_EMAIL, SCHOOL_NAME } from '../school.js';
import './portal-shell.css';

const overview = ['overview', 'Overview', LayoutDashboard];
const attendance = ['attendance', 'Attendance', CalendarCheck];
const homework = ['homework', 'Homework', BookOpen];
const announcements = ['announcements', 'Announcements', Megaphone];

const parentNavigation = [
  overview, attendance, homework, ['results', 'Results', GraduationCap],
  ['fees', 'Fee details', Wallet], announcements,
];
const teacherNavigation = [
  overview, attendance, ['students', 'Students', Users], homework, announcements,
];
const pageDescriptions = {
  attendance: 'Review attendance by school date.',
  homework: 'Check assignments, deadlines, and submission status.',
  results: 'Review marks by subject.',
  fees: 'Check the current balance and payment history.',
  announcements: 'Read notices and updates from the school.',
  students: 'Find students by name or student ID.',
};
const compactQuery = '(max-width: 800px)';

function useCompactPortal() {
  const [compact, setCompact] = useState(() => window.matchMedia(compactQuery).matches);

  useEffect(() => {
    const query = window.matchMedia(compactQuery);
    const onChange = (event) => setCompact(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return compact;
}

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('');
}

function Portal() {
  const [data, setData] = useState(readPortalData);
  const [user, setUser] = useState(null);
  const [location, setLocation] = useState({ page: 'overview' });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState('');
  const [formError, setFormError] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [removedHomework, setRemovedHomework] = useState(null);
  const compact = useCompactPortal();
  const menuToggle = useRef(null);
  const drawerClose = useRef(null);
  const heading = useRef(null);
  const focusAfterNavigation = useRef(false);
  const drawerOpen = compact && mobileOpen;
  const { page, target } = location;
  const today = getSchoolDate();

  useEffect(() => {
    function syncData(event) {
      if (event.key === STORAGE_KEY || event.key === null) setData(readPortalData());
    }
    window.addEventListener('storage', syncData);
    return () => window.removeEventListener('storage', syncData);
  }, []);

  useEffect(() => {
    if (drawerOpen) drawerClose.current?.focus();
    if (!compact) setMobileOpen(false);
  }, [compact, drawerOpen]);

  useEffect(() => {
    if (!user || !focusAfterNavigation.current) return;
    focusAfterNavigation.current = false;
    const destination = (target && document.getElementById(target)) || heading.current;
    destination?.focus();
  }, [location, target, user]);

  function update(key, value) {
    const next = writePortalData(key, value);
    if (!next) return false;
    setData(next);
    return true;
  }

  function setPage(nextPage, focusTarget) {
    focusAfterNavigation.current = true;
    setLocation({ page: nextPage, target: focusTarget });
    setFeedback(null);
    setMobileOpen(false);
  }

  function closeDrawer() {
    setMobileOpen(false);
    window.requestAnimationFrame(() => menuToggle.current?.focus());
  }

  function onDrawerKeyDown(event) {
    if (!drawerOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key !== 'Tab') return;

    const controls = [...event.currentTarget.querySelectorAll('a[href], button:not(:disabled)')];
    const first = controls[0];
    const last = controls.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  }

  function logout() {
    setUser(null);
    setRemovedHomework(null);
    setPage('overview');
  }

  function openModal(kind) {
    setFormError('');
    setModal(kind);
  }

  function closeModal() {
    setModal('');
    setFormError('');
  }

  function submitClassroomForm(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = form.get('title').trim();
    const id = crypto.randomUUID?.() ?? String(Date.now());
    const isHomework = modal === 'homework';

    if (!title || (!isHomework && !form.get('body').trim())) {
      setFormError(isHomework ? 'Enter a homework title.' : 'Enter a title and message.');
      return;
    }

    const record = isHomework
      ? { id, title, subject: form.get('subject'), due: form.get('due'), status: 'Pending', teacher: user.name }
      : { id, title, body: form.get('body').trim(), date: today, by: user.name, tag: form.get('tag') || 'Notice' };
    const key = isHomework ? 'homework' : 'announcements';
    if (!update(key, (items) => [record, ...items])) {
      setFormError('The browser could not save this change. Your entries are still here. Try again.');
      return;
    }

    closeModal();
    setFeedback({ text: isHomework ? 'Homework added.' : 'Announcement published.' });
  }

  function removeHomework(assignment) {
    const index = data.homework.findIndex((item) => item.id === assignment.id);
    if (!update('homework', (items) => items.filter((item) => item.id !== assignment.id))) {
      setFeedback({ error: true, text: 'Homework could not be removed. Try again.' });
      return;
    }

    setRemovedHomework({ assignment, index });
    setFeedback(null);
    window.requestAnimationFrame(() => document.getElementById('undo-homework')?.focus());
  }

  function undoRemoveHomework() {
    const { assignment, index } = removedHomework;
    if (!update('homework', (items) => {
      if (items.some((item) => item.id === assignment.id)) return items;
      return items.toSpliced(Math.max(0, index), 0, assignment);
    })) {
      setFeedback({ error: true, text: 'Homework could not be restored. Try again.' });
      return;
    }

    setRemovedHomework(null);
    setPage('homework', 'homework-' + assignment.id);
    setFeedback({ text: 'Homework restored.' });
  }

  if (!user) {
    return <PortalLogin onLogin={(account) => { setPage('overview'); setUser(account); }} />;
  }

  const teacher = user.role === 'teacher';
  const navigation = teacher ? teacherNavigation : parentNavigation;
  const title = navigation.find(([id]) => id === page)?.[1] ?? 'Overview';
  const role = teacher ? 'Teacher' : 'Parent';
  const headingText = page === 'overview'
    ? (teacher ? 'Class overview' : 'Parent overview')
    : title;

  return (
    <div className="app-shell portal-app">
      <aside
        id="portal-navigation"
        className={'sidebar' + (drawerOpen ? ' open' : '')}
        inert={compact && !drawerOpen ? true : undefined}
        aria-hidden={compact && !drawerOpen ? true : undefined}
        role={drawerOpen ? 'dialog' : undefined}
        aria-modal={drawerOpen ? true : undefined}
        aria-label={drawerOpen ? 'Portal navigation' : undefined}
        onKeyDown={onDrawerKeyDown}
      >
        <div className="brand portal-brand">
          <a href="/">
            <span className="brand-icon"><School size={21} aria-hidden="true" /></span>
            <span>{SCHOOL_NAME}</span>
          </a>
          <button type="button" ref={drawerClose} className="close-menu" aria-label="Close menu" onClick={closeDrawer}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="school-label">{role} portal</p>
        <nav aria-label="Portal">
          {navigation.map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              className={'nav-item' + (page === id ? ' selected' : '')}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => setPage(id)}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <b>Need help?</b>
            <a href={'mailto:' + SCHOOL_EMAIL}>
              Contact the school office <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <div className="side-user">
            <div className="avatar" aria-hidden="true">{initials(user.name)}</div>
            <div><b>{user.name}</b><small>{role} demo</small></div>
            <button type="button" aria-label="Sign out" onClick={logout}>
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>
      <div className="main-area" inert={drawerOpen ? true : undefined}>
        <a className="portal-skip" href="#portal-main">Skip to content</a>
        <header className="topbar">
          <button
            ref={menuToggle}
            type="button"
            className="mobile-menu"
            aria-expanded={drawerOpen}
            aria-controls="portal-navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={21} aria-hidden="true" /> Menu
          </button>
          <span className="portal-top-title">{role} portal</span>
          <button type="button" className="icon-btn" aria-label="Open announcements" onClick={() => setPage('announcements')}>
            <Bell size={20} aria-hidden="true" />
          </button>
        </header>
        <main id="portal-main" className="content" tabIndex={-1}>
          <div className="page-heading">
            <div>
              <h1 ref={heading} tabIndex={-1}>{headingText}</h1>
              {pageDescriptions[page] && <p>{pageDescriptions[page]}</p>}
            </div>
          </div>
          <div role="status">
            {feedback && !feedback.error && <p className="portal-feedback">{feedback.text}</p>}
          </div>
          <div role="alert">
            {feedback?.error && <p className="portal-feedback portal-feedback-error">{feedback.text}</p>}
          </div>
          {page === 'overview' && (teacher
            ? <TeacherOverview data={data} setPage={setPage} onModal={openModal} today={today} summary={getAttendanceSummary(data, DEMO_CLASS_ID, today)} />
            : <ParentOverview data={data} setPage={setPage} today={today} attendance={getParentAttendance(data)} />
          )}
          {page === 'attendance' && <PortalAttendance data={data} teacher={teacher} update={update} today={today} />}
          {page === 'homework' && (
            <Homework
              items={data.homework}
              teacher={teacher}
              onAdd={() => openModal('homework')}
              onRemove={removeHomework}
              removed={removedHomework}
              onUndo={undoRemoveHomework}
            />
          )}
          {page === 'results' && !teacher && <Results items={data.results} />}
          {page === 'fees' && !teacher && <Fees data={data} today={today} />}
          {page === 'announcements' && <Announcements items={data.announcements} teacher={teacher} onAdd={() => openModal('announcement')} />}
          {page === 'students' && teacher && <Students students={data.students} />}
          <footer className="footer portal-footer">
            <span>{SCHOOL_NAME}</span>
            <a href="/">School website</a>
          </footer>
        </main>
      </div>
      {drawerOpen && <div className="scrim" aria-hidden="true" onClick={closeDrawer} />}
      {modal && <PortalDialog key={modal} kind={modal} onClose={closeModal} onSubmit={submitClassroomForm} error={formError} />}
    </div>
  );
}

function Homework({ items, teacher, onAdd, onRemove, removed, onUndo }) {
  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));

  return (
    <section className="portal-record-section" aria-labelledby="homework-title">
      <div className="portal-section-heading">
        <h2 id="homework-title">{teacher ? 'Class assignments' : 'All assignments'}</h2>
        {teacher && <button type="button" className="primary" onClick={onAdd}><Plus size={18} aria-hidden="true" /> Add homework</button>}
      </div>
      {removed && (
        <div className="portal-feedback portal-undo">
          <span role="status">Removed {removed.assignment.title}.</span>
          <button id="undo-homework" type="button" className="secondary" onClick={onUndo}>Undo removal</button>
        </div>
      )}
      {sorted.length ? (
        <ul className="portal-record-list">
          {sorted.map((assignment) => (
            <li id={'homework-' + assignment.id} className="portal-record" key={assignment.id} tabIndex={-1}>
              <div className="portal-record-copy">
                <h3>{assignment.title}</h3>
                <p>{assignment.subject} · Due <time dateTime={assignment.due}>{formatAttendanceDate(assignment.due)}</time></p>
                <p>{assignment.teacher}</p>
              </div>
              <div className="portal-record-actions">
                <span className={'status ' + assignment.status.toLowerCase()}>{assignment.status}</span>
                {teacher && (
                  <button
                    type="button" className="secondary"
                    aria-label={'Remove homework: ' + assignment.title}
                    onClick={() => onRemove(assignment)}
                  >
                    Remove
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="portal-empty">{teacher ? 'No assignments yet. Add homework to get started.' : 'There are no assignments to review.'}</p>}
    </section>
  );
}

function Results({ items }) {
  return (
    <section className="portal-record-section" aria-labelledby="results-title">
      <div className="portal-section-heading"><h2 id="results-title">Marks by subject</h2></div>
      {items.length ? (
        <ul className="portal-record-list">
          {items.map((result) => (
            <li className="portal-record" key={result.subject}>
              <div className="portal-record-copy"><h3>{result.subject}</h3><p>{result.score} out of {result.total} marks</p></div>
              <span className="status submitted">Grade {result.grade}</span>
            </li>
          ))}
        </ul>
      ) : <p className="portal-empty">No results have been posted.</p>}
    </section>
  );
}

function Announcements({ items, teacher, onAdd }) {
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="portal-record-section" aria-labelledby="notices-title">
      <div className="portal-section-heading">
        <h2 id="notices-title">School notices</h2>
        {teacher && <button type="button" className="primary" onClick={onAdd}><Plus size={18} aria-hidden="true" /> New announcement</button>}
      </div>
      {sorted.length ? (
        <ul className="portal-record-list">
          {sorted.map((notice) => (
            <li id={'announcement-' + notice.id} className="portal-record" key={notice.id} tabIndex={-1}>
              <div className="portal-record-copy">
                <p>{notice.tag} · <time dateTime={notice.date}>{formatAttendanceDate(notice.date)}</time></p>
                <h3>{notice.title}</h3>
                <p className="notice-body">{notice.body}</p>
                <p>Posted by {notice.by}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : <p className="portal-empty">There are no notices yet.</p>}
    </section>
  );
}

function Students({ students }) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const filtered = students.filter((student) =>
    student.class === DEMO_CLASS_ID && (student.name + ' ' + student.id).toLowerCase().includes(needle)
  );

  return (
    <section className="portal-record-section" aria-labelledby="students-title">
      <div className="portal-section-heading">
        <h2 id="students-title">Class {DEMO_CLASS_ID} roster</h2>
        <label className="portal-search">
          Find a student
          <span><Search size={18} aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name or student ID" /></span>
        </label>
      </div>
      {filtered.length ? (
        <ul className="portal-record-list">
          {filtered.map((student) => (
            <li className="portal-record" key={student.id}>
              <div className="portal-record-copy"><h3>{student.name}</h3><p>{student.id} · Roll number {student.roll}</p></div>
            </li>
          ))}
        </ul>
      ) : <p className="portal-empty" role="status">No students match that search.</p>}
    </section>
  );
}

export default Portal;
