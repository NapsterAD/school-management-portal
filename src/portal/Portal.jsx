import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight, Bell, BookOpen, CalendarCheck, CheckCircle2, Download, Ellipsis, GraduationCap,
  LayoutDashboard, LogOut, Megaphone, Plus, Search, Users, Wallet, X,
} from 'lucide-react';
import SchoolBrand from '../SchoolBrand.jsx';
import PortalLogin from './Login.jsx';
import PortalDialog from './PortalDialog.jsx';
import PortalAttendance from './Attendance.jsx';
import { Fees, ParentOverview, TeacherOverview } from './Dashboards.jsx';
import {
  DEMO_CLASS_ID, formatAttendanceDate, getAttendanceSummary, getParentAttendance, getSchoolDate,
} from './attendance.js';
import { readPortalData, STORAGE_KEY, writePortalData } from './portalData.js';
import { downloadCsv, useStoredView } from './staffTools.js';
import { SCHOOL_EMAIL, SCHOOL_NAME, SCHOOL_PROFILE } from '../school.js';
import { clearDemoSession, readDemoSession, saveDemoSession } from '../auth/demoAuth.js';
import { useScrollInsets } from '../scroll.js';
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
const mobileNavigation = [overview, attendance, homework];
const pageDescriptions = {
  attendance: 'Review attendance by school date.',
  homework: 'Check assignments, deadlines, and submission status.',
  results: 'Review marks by subject.',
  fees: 'Check your balance and recorded payments.',
  announcements: 'Read notices and updates from the school.',
  students: 'Find students by name or student ID.',
};
const compactQuery = '(max-width: 800px)';

function readPortalPage(role) {
  const requestedPage = new URLSearchParams(window.location.search).get('view');
  const navigation = role === 'teacher' ? teacherNavigation : parentNavigation;
  return navigation.some(([id]) => id === requestedPage) ? requestedPage : 'overview';
}

function portalUrl(role, page) {
  const url = new URL(window.location.href);
  if (role === 'teacher') url.searchParams.set('role', role);
  else url.searchParams.delete('role');
  if (page === 'overview') url.searchParams.delete('view');
  else url.searchParams.set('view', page);
  return url;
}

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
  const [user, setUser] = useState(() => {
    const session = readDemoSession();
    const requestedRole = new URLSearchParams(window.location.search).get('role') ?? 'parent';
    return session && ['parent', 'teacher'].includes(session.role) && session.role === requestedRole ? session : null;
  });
  const [location, setLocation] = useState({ page: 'overview' });
  const [mobileOpen, setMobileOpen] = useState(false);
  const [modal, setModal] = useState('');
  const [formError, setFormError] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [removedHomework, setRemovedHomework] = useState(null);
  const [attendanceDrafts, setAttendanceDrafts] = useState({});
  const [attendanceDate, setAttendanceDate] = useState('');
  const compact = useCompactPortal();
  const menuToggle = useRef(null);
  const drawerClose = useRef(null);
  const heading = useRef(null);
  const topbar = useRef(null);
  const mobileDock = useRef(null);
  const focusAfterNavigation = useRef(false);
  const drawerOpen = compact && mobileOpen;
  const { page, target } = location;
  const today = getSchoolDate();
  const hasAttendanceDrafts = Object.values(attendanceDrafts).some(marks => Object.keys(marks).length > 0);
  useScrollInsets(topbar, mobileDock, Boolean(user), compact);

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
    const record = target && document.getElementById(target);
    (record || heading.current)?.focus({ preventScroll: true });
    if (record) record.scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0 });
  }, [location, target, user]);

  useEffect(() => {
    if (!user) return;
    function restorePage(event) {
      focusAfterNavigation.current = true;
      setLocation({ page: readPortalPage(user.role), target: event.state?.portalTarget });
      setFeedback(null);
      setMobileOpen(false);
      setModal('');
    }
    window.addEventListener('popstate', restorePage);
    return () => window.removeEventListener('popstate', restorePage);
  }, [user]);

  useEffect(() => {
    if (!hasAttendanceDrafts) return;
    function warnBeforeLeaving(event) {
      event.preventDefault();
      event.returnValue = true;
    }
    window.addEventListener('beforeunload', warnBeforeLeaving);
    return () => window.removeEventListener('beforeunload', warnBeforeLeaving);
  }, [hasAttendanceDrafts]);

  function update(key, value, activityText) {
    const next = writePortalData(key, value);
    if (!next) return false;

    if (activityText && user?.role === 'teacher') {
      const withActivity = writePortalData('activity', items => [
        {
          id: crypto.randomUUID?.() ?? String(Date.now()),
          text: activityText,
          date: today,
        },
        ...items,
      ].slice(0, 8));
      setData(withActivity ?? next);
    } else {
      setData(next);
    }
    return true;
  }

  function setPage(nextPage, focusTarget) {
    if (nextPage !== page) window.history.pushState({ portalTarget: focusTarget }, '', portalUrl(user.role, nextPage));
    focusAfterNavigation.current = true;
    setLocation({ page: nextPage, target: focusTarget });
    setFeedback(null);
    setMobileOpen(false);
  }

  function revealFocusedControl(event) {
    const field = event.target;
    if (!(field instanceof HTMLElement) || field.tabIndex < 0 || !field.matches(':focus-visible')) return;

    const content = event.currentTarget;
    const control = field.closest('.attendance-choice') ?? field;
    // Wait for native focus scrolling before checking the sticky overlays.
    window.requestAnimationFrame(() => {
      if (document.activeElement !== field) return;

      const top = (topbar.current?.getBoundingClientRect().bottom ?? 0) + 8;
      const dockTop = mobileDock.current?.getBoundingClientRect().top ?? window.innerHeight;
      const saveBar = content.querySelector('.attendance-save-bar[data-unsaved="true"]');
      const saveTop = saveBar && !saveBar.contains(field) && window.getComputedStyle(saveBar).position === 'sticky'
        ? saveBar.getBoundingClientRect().top
        : window.innerHeight;
      const bottom = Math.min(dockTop, saveTop) - 8;
      const bounds = control.getBoundingClientRect();
      if (bounds.top < top || bounds.bottom > bottom) {
        window.scrollBy({ top: bounds.top < top ? bounds.top - top : bounds.bottom - bottom, behavior: 'instant' });
      }
    });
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
    if (hasAttendanceDrafts && !window.confirm('Sign out and discard your unsaved attendance changes?')) return;
    window.history.replaceState(null, '', portalUrl(user.role, 'overview'));
    setAttendanceDrafts({});
    setAttendanceDate('');
    clearDemoSession();
    setUser(null);
    setRemovedHomework(null);
    setLocation({ page: 'overview' });
    setFeedback(null);
    setMobileOpen(false);
  }

  function login(account) {
    const session = saveDemoSession(account);
    if (!session) {
      return false;
    }
    if (account.role === 'staff') {
      window.location.assign(`/operations?role=${account.staffRole}`);
      return true;
    }
    const nextPage = readPortalPage(account.role);
    window.history.replaceState(null, '', portalUrl(account.role, nextPage));
    focusAfterNavigation.current = true;
    setLocation({ page: nextPage });
    setUser(account);
    return true;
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
    if (!update(key, (items) => [record, ...items], isHomework ? `Assigned homework: ${title}` : `Published notice: ${title}`)) {
      setFormError('The browser could not save this change. Your entries are still here. Try again.');
      return;
    }

    closeModal();
    setFeedback({ text: isHomework ? 'Homework added.' : 'Announcement published.' });
  }

  function removeHomework(assignment) {
    const index = data.homework.findIndex((item) => item.id === assignment.id);
    if (!update('homework', (items) => items.filter((item) => item.id !== assignment.id), `Removed homework: ${assignment.title}`)) {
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
    }, `Restored homework: ${assignment.title}`)) {
      setFeedback({ error: true, text: 'Homework could not be restored. Try again.' });
      return;
    }

    setRemovedHomework(null);
    setPage('homework', 'homework-' + assignment.id);
    setFeedback({ text: 'Homework restored.' });
  }

  if (!user) {
    return <PortalLogin onLogin={login} />;
  }

  const teacher = user.role === 'teacher';
  const navigation = teacher ? teacherNavigation : parentNavigation;
  const title = navigation.find(([id]) => id === page)?.[1] ?? 'Overview';
  const role = teacher ? 'Teacher' : 'Parent';
  const headingText = page === 'overview'
    ? (teacher ? 'Today’s class' : 'Parent overview')
    : title;

  return (
    <div className={'app-shell portal-app' + (teacher ? ' portal-staff' : '')}>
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
        <div className="portal-brand">
          <SchoolBrand />
          <button type="button" ref={drawerClose} className="close-menu" aria-label="Close menu" onClick={closeDrawer}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="school-label">{teacher ? 'Staff workspace' : 'Parent portal'}</p>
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
        {teacher && (
          <nav className="portal-tool-links" aria-label="Teacher academic tools">
            <p>Academic tools</p>
            <a className="nav-item" href="/operations?module=learning&role=teacher">
              <BookOpen size={18} aria-hidden="true" /> Learning hub <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a className="nav-item" href="/operations?module=exams&role=teacher">
              <GraduationCap size={18} aria-hidden="true" /> Exams & reports <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </nav>
        )}
        <div className="sidebar-bottom">
          <div className="help-card">
            <b>School office</b>
            <a href={'mailto:' + SCHOOL_EMAIL}>
              Get portal help <ArrowUpRight size={14} aria-hidden="true" />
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
        <a className="skip-link" href="#portal-main">Skip to content</a>
        <header className="topbar" ref={topbar}>
          <div className="topbar-inner">
            <div className="topbar-context">
              <span className="portal-top-title">{teacher ? 'Staff workspace' : 'Parent portal'}</span>
              <div className="topbar-meta">
                <time className="topbar-date" dateTime={today}>{formatAttendanceDate(today, 'full')}</time>
                {teacher && (
                  <>
                    <span>{role}</span>
                    <span>Class {DEMO_CLASS_ID}</span>
                    <span>{SCHOOL_PROFILE.academicYear}</span>
                  </>
                )}
              </div>
            </div>
            <div className="topbar-actions">
              <button type="button" className="icon-btn" aria-label="Open announcements" onClick={() => setPage('announcements')}>
                <Bell size={20} aria-hidden="true" />
              </button>
              <span className="topbar-user"><span className="avatar" aria-hidden="true">{initials(user.name)}</span><span>{user.name}</span></span>
            </div>
          </div>
        </header>
        <main id="portal-main" className="content" tabIndex={-1} onFocus={revealFocusedControl}>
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
          <div className="portal-view" key={page}>
            {page === 'overview' && (teacher
              ? <TeacherOverview data={data} setPage={setPage} onModal={openModal} today={today} summary={getAttendanceSummary(data, DEMO_CLASS_ID, today)} activity={data.activity} />
              : <ParentOverview data={data} setPage={setPage} today={today} attendance={getParentAttendance(data)} />
            )}
            {page === 'attendance' && (
              <PortalAttendance
                data={data}
                teacher={teacher}
                compact={compact}
                update={update}
                drafts={attendanceDrafts}
                setDrafts={setAttendanceDrafts}
                date={attendanceDate || today}
                setDate={setAttendanceDate}
              />
            )}
            {page === 'homework' && (
              <Homework
                items={data.homework}
                teacher={teacher}
                today={today}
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
          </div>
          <footer className="footer portal-footer">
            <span>{SCHOOL_NAME}</span>
            <a href="/">School website</a>
          </footer>
        </main>
        {compact && (
          <div className="portal-mobile-dock" ref={mobileDock}>
            <nav className="portal-bottom-nav" aria-label="Quick navigation">
              {mobileNavigation.map(([id, label, Icon]) => (
                <button key={id} type="button" aria-current={page === id ? 'page' : undefined} onClick={() => setPage(id)}>
                  <Icon size={20} aria-hidden="true" /> {id === 'overview' ? 'Home' : label}
                </button>
              ))}
              <button
                ref={menuToggle}
                type="button"
                className="mobile-menu"
                aria-current={mobileNavigation.some(([id]) => id === page) ? undefined : 'location'}
                aria-expanded={drawerOpen}
                aria-controls="portal-navigation"
                onClick={() => setMobileOpen(true)}
              >
                <Ellipsis size={21} aria-hidden="true" /> More
              </button>
            </nav>
          </div>
        )}
      </div>
      {drawerOpen && <div className="scrim" aria-hidden="true" onClick={closeDrawer} />}
      {modal && <PortalDialog key={modal} kind={modal} onClose={closeModal} onSubmit={submitClassroomForm} error={formError} />}
    </div>
  );
}

function Homework({ items, teacher, today, onAdd, onRemove, removed, onUndo }) {
  const sorted = [...items].sort((a, b) => a.due.localeCompare(b.due));
  const [view, setView] = useStoredView('northstar-teacher-homework-view', 'all', ['all', 'pending', 'submitted', 'overdue']);
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visibleAssignments = sorted.filter((assignment) => {
    const matchesView = view === 'all'
      || assignment.status.toLowerCase() === view
      || (view === 'overdue' && assignment.status === 'Pending' && assignment.due < today);
    const matchesQuery = `${assignment.title} ${assignment.subject} ${assignment.teacher}`.toLowerCase().includes(needle);
    return matchesView && matchesQuery;
  });

  function exportAssignments() {
    downloadCsv(
      'class-8a-homework.csv',
      visibleAssignments,
      [
        { key: 'title', label: 'Assignment' },
        { key: 'subject', label: 'Subject' },
        { key: 'due', label: 'Due date' },
        { key: 'status', label: 'Status' },
        { key: 'teacher', label: 'Teacher' },
      ],
    );
  }

  return (
    <section className="portal-record-section" aria-labelledby="homework-title">
      <div className="portal-section-heading">
        <div>
          <h2 id="homework-title">{teacher ? 'Class assignments' : 'All assignments'}</h2>
          {teacher && <p className="staff-section-description">Review due dates, submission state, and assignment ownership.</p>}
        </div>
        {teacher && (
          <button type="button" className="primary" onClick={onAdd}>
            <Plus size={18} aria-hidden="true" /> Add homework
          </button>
        )}
      </div>
      {removed && (
        <div className="portal-feedback portal-undo">
          <span role="status">Removed {removed.assignment.title}.</span>
          <button id="undo-homework" type="button" className="secondary" onClick={onUndo}>Undo removal</button>
        </div>
      )}
      {sorted.length ? (
        teacher ? (
          <>
            <div className="staff-filterbar">
              <label className="staff-filter-field">
                <span>Saved view</span>
                <select value={view} onChange={event => setView(event.currentTarget.value)}>
                  <option value="all">All assignments</option>
                  <option value="pending">Pending</option>
                  <option value="submitted">Submitted</option>
                  <option value="overdue">Overdue</option>
                </select>
              </label>
              <label className="staff-search-field">
                <span>Search</span>
                <span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} placeholder="Title, subject, or teacher" /></span>
              </label>
              <button type="button" className="staff-secondary-action" onClick={exportAssignments}>
                <Download size={16} aria-hidden="true" /> Export view
              </button>
              <span className="staff-view-count" role="status">{visibleAssignments.length} of {sorted.length} shown</span>
            </div>
            {visibleAssignments.length ? (
              <div className="staff-table-wrap">
                <table className="staff-table">
                  <caption className="visually-hidden">Class assignments</caption>
                  <thead>
                    <tr>
                      <th scope="col">Assignment</th>
                      <th scope="col">Subject</th>
                      <th scope="col">Due</th>
                      <th scope="col">Status</th>
                      <th scope="col">Teacher</th>
                      <th scope="col"><span className="visually-hidden">Actions</span></th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleAssignments.map((assignment) => (
                      <tr id={'homework-' + assignment.id} key={assignment.id} tabIndex={-1}>
                        <th scope="row">{assignment.title}</th>
                        <td>{assignment.subject}</td>
                        <td><time dateTime={assignment.due}>{formatAttendanceDate(assignment.due)}</time></td>
                        <td><span className={'status ' + assignment.status.toLowerCase()}>{assignment.status}</span></td>
                        <td>{assignment.teacher}</td>
                        <td>
                          <button
                            type="button" className="staff-table-action remove-assignment"
                            aria-label={'Remove homework: ' + assignment.title}
                            onClick={() => onRemove(assignment)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="portal-empty" role="status">No assignments match this view.</p>}
          </>
        ) : (
          <ul className="portal-record-list">
            {sorted.map((assignment) => (
              <li id={'homework-' + assignment.id} className="portal-record" key={assignment.id} tabIndex={-1}>
                <span className="portal-record-icon"><BookOpen size={20} aria-hidden="true" /></span>
                <div className="portal-record-copy">
                  <h3>{assignment.title}</h3>
                  <p>{assignment.subject} · Due <time dateTime={assignment.due}>{formatAttendanceDate(assignment.due)}</time></p>
                  <p>{assignment.teacher}</p>
                </div>
                <div className="portal-record-actions">
                  <span className={'status ' + assignment.status.toLowerCase()}>{assignment.status}</span>
                </div>
              </li>
            ))}
          </ul>
        )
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
              <span className="portal-record-icon"><GraduationCap size={20} aria-hidden="true" /></span>
              <div className="portal-record-copy">
                <h3>{result.subject}</h3>
                <p>{result.score} out of {result.total} marks</p>
                <meter className="portal-score-meter" min={0} max={result.total} value={result.score} aria-label={result.subject + ' marks'} />
              </div>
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
  const [view, setView] = useStoredView('northstar-teacher-notice-view', 'all', ['all', 'Urgent', 'Event', 'Notice', 'Meeting']);
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const visibleNotices = sorted.filter((notice) => {
    const matchesView = view === 'all' || notice.tag === view;
    const matchesQuery = `${notice.title} ${notice.body} ${notice.by}`.toLowerCase().includes(needle);
    return matchesView && matchesQuery;
  });

  function exportNotices() {
    downloadCsv(
      'school-notices.csv',
      visibleNotices,
      [
        { key: 'title', label: 'Notice' },
        { key: 'tag', label: 'Category' },
        { key: 'date', label: 'Published' },
        { key: 'by', label: 'Publisher' },
        { key: 'body', label: 'Message' },
      ],
    );
  }

  return (
    <section className="portal-record-section" aria-labelledby="notices-title">
      <div className="portal-section-heading">
        <div>
          <h2 id="notices-title">School notices</h2>
          {teacher && <p className="staff-section-description">Filter the current notice register and export the selected view.</p>}
        </div>
        {teacher && <button type="button" className="primary" onClick={onAdd}><Plus size={18} aria-hidden="true" /> New announcement</button>}
      </div>
      {sorted.length ? (
        teacher ? (
          <>
            <div className="staff-filterbar">
              <label className="staff-filter-field">
                <span>Saved view</span>
                <select value={view} onChange={event => setView(event.currentTarget.value)}>
                  <option value="all">All notices</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Event">Events</option>
                  <option value="Notice">Notices</option>
                  <option value="Meeting">Meetings</option>
                </select>
              </label>
              <label className="staff-search-field">
                <span>Search</span>
                <span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} placeholder="Title, office, or message" /></span>
              </label>
              <button type="button" className="staff-secondary-action" onClick={exportNotices}>
                <Download size={16} aria-hidden="true" /> Export view
              </button>
              <span className="staff-view-count" role="status">{visibleNotices.length} of {sorted.length} shown</span>
            </div>
            {visibleNotices.length ? (
              <div className="staff-table-wrap">
                <table className="staff-table staff-notice-table">
                  <caption className="visually-hidden">School notices</caption>
                  <thead>
                    <tr>
                      <th scope="col">Notice</th>
                      <th scope="col">Category</th>
                      <th scope="col">Published</th>
                      <th scope="col">Publisher</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleNotices.map((notice) => (
                      <tr id={'announcement-' + notice.id} key={notice.id} tabIndex={-1}>
                        <th scope="row"><strong>{notice.title}</strong><span className="staff-row-detail">{notice.body}</span></th>
                        <td><span className="status notice-status" data-urgent={notice.tag === 'Urgent'}>{notice.tag}</span></td>
                        <td><time dateTime={notice.date}>{formatAttendanceDate(notice.date)}</time></td>
                        <td>{notice.by}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : <p className="portal-empty" role="status">No notices match this view.</p>}
          </>
        ) : (
          <ul className="portal-record-list">
            {sorted.map((notice) => (
              <li id={'announcement-' + notice.id} className="portal-record" key={notice.id} tabIndex={-1}>
                <span className="portal-record-icon"><Megaphone size={20} aria-hidden="true" /></span>
                <div className="portal-record-copy">
                  <h3>{notice.title}</h3>
                  <p><time dateTime={notice.date}>{formatAttendanceDate(notice.date)}</time> · {notice.by}</p>
                  <p className="notice-body">{notice.body}</p>
                </div>
                <span className="status notice-status" data-urgent={notice.tag === 'Urgent'}>{notice.tag}</span>
              </li>
            ))}
          </ul>
        )
      ) : <p className="portal-empty">There are no notices yet.</p>}
    </section>
  );
}

function Students({ students }) {
  const [query, setQuery] = useState('');
  const [view, setView] = useStoredView('northstar-teacher-student-view', 'all', ['all', 'below90', '90plus']);
  const [sortBy, setSortBy] = useStoredView('northstar-teacher-student-sort', 'roll', ['roll', 'name', 'attendance']);
  const [selectedIds, setSelectedIds] = useState([]);
  const needle = query.trim().toLowerCase();
  const filtered = students
    .filter((student) => {
      const percentage = Number.parseInt(student.attendance, 10);
      const matchesView = view === 'all' || (view === 'below90' && percentage < 90) || (view === '90plus' && percentage >= 90);
      const matchesQuery = (student.name + ' ' + student.id).toLowerCase().includes(needle);
      return student.class === DEMO_CLASS_ID && matchesView && matchesQuery;
    })
    .sort((left, right) => {
      if (sortBy === 'name') return left.name.localeCompare(right.name);
      if (sortBy === 'attendance') return Number.parseInt(left.attendance, 10) - Number.parseInt(right.attendance, 10);
      return left.roll - right.roll;
    });
  const allVisibleSelected = filtered.length > 0 && filtered.every(student => selectedIds.includes(student.id));

  function toggleStudent(studentId) {
    setSelectedIds(current => current.includes(studentId)
      ? current.filter(id => id !== studentId)
      : [...current, studentId]);
  }

  function toggleAllVisible() {
    const filteredIds = new Set(filtered.map(student => student.id));
    setSelectedIds(current => allVisibleSelected
      ? current.filter(id => !filteredIds.has(id))
      : [...new Set([...current, ...filteredIds])]);
  }

  function exportStudents(selectedOnly = false) {
    const rows = selectedOnly
      ? filtered.filter(student => selectedIds.includes(student.id))
      : filtered;
    downloadCsv(
      selectedOnly ? 'selected-students.csv' : 'class-8a-students.csv',
      rows,
      [
        { key: 'name', label: 'Student' },
        { key: 'id', label: 'Student ID' },
        { key: 'class', label: 'Class' },
        { key: 'roll', label: 'Roll number' },
        { key: 'attendance', label: 'Attendance' },
      ],
    );
  }

  return (
    <section className="portal-record-section" aria-labelledby="students-title">
      <div className="portal-section-heading">
        <div>
          <h2 id="students-title">Class {DEMO_CLASS_ID} roster</h2>
          <p className="staff-section-description">Search, filter, and export the current class roster.</p>
        </div>
        <button type="button" className="staff-secondary-action" onClick={() => exportStudents(false)}>
          <Download size={16} aria-hidden="true" /> Export view
        </button>
      </div>

      <div className="staff-filterbar">
        <label className="staff-filter-field">
          <span>Saved view</span>
          <select value={view} onChange={event => setView(event.currentTarget.value)}>
            <option value="all">All students</option>
            <option value="below90">Attendance below 90%</option>
            <option value="90plus">Attendance 90% or higher</option>
          </select>
        </label>
        <label className="staff-filter-field">
          <span>Sort by</span>
          <select value={sortBy} onChange={event => setSortBy(event.currentTarget.value)}>
            <option value="roll">Roll number</option>
            <option value="name">Name</option>
            <option value="attendance">Attendance</option>
          </select>
        </label>
        <label className="staff-search-field">
          <span>Find a student</span>
          <span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} placeholder="Name or student ID" /></span>
        </label>
        <span className="staff-view-count" role="status">{filtered.length} of {students.filter(student => student.class === DEMO_CLASS_ID).length} shown</span>
      </div>

      {filtered.length ? (
        <>
          {selectedIds.length > 0 && (
            <div className="staff-bulkbar" role="status">
              <span>{selectedIds.length} selected</span>
              <button type="button" className="staff-secondary-action" onClick={() => exportStudents(true)}>
                <Download size={16} aria-hidden="true" /> Export selected
              </button>
              <button type="button" className="staff-text-action" onClick={() => setSelectedIds([])}>Clear selection</button>
            </div>
          )}
          <div className="staff-table-wrap">
            <table className="staff-table">
              <caption className="visually-hidden">Class {DEMO_CLASS_ID} roster</caption>
              <thead>
                <tr>
                  <th scope="col">
                    <input
                      type="checkbox"
                      checked={allVisibleSelected}
                      onChange={toggleAllVisible}
                      aria-label="Select all visible students"
                    />
                  </th>
                  <th scope="col">Student</th>
                  <th scope="col">Student ID</th>
                  <th scope="col">Roll</th>
                  <th scope="col">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((student) => (
                  <tr key={student.id}>
                    <td>
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(student.id)}
                        onChange={() => toggleStudent(student.id)}
                        aria-label={`Select ${student.name}`}
                      />
                    </td>
                    <th scope="row"><span className="staff-person"><span className="staff-person-avatar" aria-hidden="true">{initials(student.name)}</span>{student.name}</span></th>
                    <td>{student.id}</td>
                    <td className="staff-numeric">{student.roll}</td>
                    <td><span className={Number.parseInt(student.attendance, 10) < 90 ? 'staff-attendance staff-attendance-low' : 'staff-attendance'}>{student.attendance}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : <p className="portal-empty" role="status">No students match that search.</p>}
    </section>
  );
}

export default Portal;
