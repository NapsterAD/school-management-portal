
import React, { useEffect, useState } from 'react';

import {
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  GraduationCap,
  Wallet,
  Megaphone,
  Users,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  LogOut,
  Plus,
  School,
  ChevronRight,
} from 'lucide-react';

import Login from './Login';
import StudentPortal from './StudentPortal';
import TeacherPortal from './TeacherPortal';

import { initial } from './portalData';

import '../style.css';

const parentNav = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'attendance', label: 'Attendance', Icon: CalendarCheck },
  { id: 'homework', label: 'Homework', Icon: BookOpen },
  { id: 'results', label: 'Academic results', Icon: GraduationCap },
  { id: 'fees', label: 'Fee details', Icon: Wallet },
  { id: 'announcements', label: 'Announcements', Icon: Megaphone },
];

const teacherNav = [
  { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
  { id: 'students', label: 'Students', Icon: Users },
  { id: 'attendance', label: 'Attendance', Icon: CalendarCheck },
  { id: 'homework', label: 'Homework', Icon: BookOpen },
  { id: 'announcements', label: 'Announcements', Icon: Megaphone },
];

const pageTitles = {
  overview: 'Overview',
  attendance: 'Attendance',
  homework: 'Homework',
  results: 'Academic results',
  fees: 'Fee details',
  announcements: 'Announcements',
  students: 'Student directory',
};

export default function Portal() {
  const [data, setData] = useState(initial);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [toastMessage, setToastMessage] = useState('');
  const [modal, setModal] = useState(null);

  const teacher = user?.role === 'teacher';
  const navigation = teacher ? teacherNav : parentNav;

  useEffect(() => {
    localStorage.setItem(
      'northstar-school-data',
      JSON.stringify(data)
    );
  }, [data]);

  useEffect(() => {
    if (!toastMessage) return;

    const timer = setTimeout(() => {
      setToastMessage('');
    }, 3000);

    return () => clearTimeout(timer);
  }, [toastMessage]);

  const update = (key, value) => {
    setData(current => ({
      ...current,
      [key]: value,
    }));
  };

  const toast = message => {
    setToastMessage(message);
  };

  const login = loggedInUser => {
    setUser(loggedInUser);
    setPage('overview');
    setQuery('');
  };

  const logout = () => {
    setUser(null);
    setPage('overview');
    setModal(null);
    setMobileOpen(false);
  };

  const openModal = type => {
    setModal(type);
  };

  const closeModal = () => {
    setModal(null);
  };

  const handleModalSubmit = event => {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    if (modal === 'homework') {
      const title = form.get('title')?.trim();
      const subject = form.get('subject');
      const due = form.get('due');

      if (!title || !subject || !due) return;

      const newHomework = {
        id: Date.now(),
        title,
        subject,
        due,
        status: 'Pending',
        teacher: user?.name || 'Teacher',
      };

      setData(current => ({
        ...current,
        homework: [
          newHomework,
          ...(current.homework || []),
        ],
      }));

      toast('Homework added successfully');
    }

    if (modal === 'announcement') {
      const title = form.get('title')?.trim();
      const body = form.get('body')?.trim();
      const tag = form.get('tag');

      if (!title || !body) return;

      const newAnnouncement = {
        id: Date.now(),
        title,
        body,
        tag,
        date: new Date().toISOString().slice(0, 10),
        by: user?.name || 'Teacher',
      };

      setData(current => ({
        ...current,
        announcements: [
          newAnnouncement,
          ...(current.announcements || []),
        ],
      }));

      toast('Announcement published successfully');
    }

    closeModal();
  };

  if (!user) {
    return <Login onLogin={login} />;
  }

  const initials = (user.name || 'User')
    .split(' ')
    .map(word => word[0])
    .join('')
    .slice(0, 2);

  return (
    <div className="app-shell">

      {/* Mobile background overlay */}
      {mobileOpen && (
        <div
          className="scrim"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>

        <div className="brand">
          <div className="brand-icon">
            <School size={22} />
          </div>

          <div>
            <b>NORTHSTAR</b>
            <small>INTERNATIONAL SCHOOL</small>
          </div>

          <button
            className="close-menu"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="school-label">
          NORTHSTAR INTERNATIONAL SCHOOL
        </div>

        <div className="nav-label">MAIN MENU</div>

        <nav>
          {navigation.map(item => {
            const Icon = item.Icon;

            return (
              <button
                key={item.id}
                className={`nav-item ${page === item.id ? 'selected' : ''}`}
                onClick={() => {
                  setPage(item.id);
                  setMobileOpen(false);
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="nav-label">ACCOUNT</div>

          <button
            className="nav-item"
            onClick={() => toast('Settings are coming soon')}
          >
            <Settings size={18} />
            <span>Settings</span>
          </button>

          <div className="side-user">
            <div className="avatar">
              {initials}
            </div>

            <div>
              <b>{user.name}</b>
              <small>{teacher ? 'Teacher' : 'Parent / Student'}</small>
            </div>

            <button
              className="icon-btn"
              title="Logout"
              onClick={logout}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>

      </aside>

      {/* Main area */}
      <main className="main-area">

        {/* Topbar */}
        <header className="topbar">

          <div className="topbar-left" style={{ display: 'flex', alignItems: 'center' }}>
            <button
              className="mobile-menu"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <div className="breadcrumb">
              School Portal
              <ChevronRight size={13} />
              <b>{pageTitles[page] || 'Overview'}</b>
            </div>
          </div>

          <div className="top-actions">

            <div className="term-pill">
              <span />
              Academic Session 2026–27
            </div>

            <div className="search-box">
              <Search size={15} />

              <input
                placeholder="Search..."
                value={query}
                onChange={event => setQuery(event.target.value)}
              />

              {query && (
                <button
                  className="icon-btn"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <button
              className="icon-btn notification"
              title="Announcements"
              onClick={() => setPage('announcements')}
            >
              <Bell size={19} />

              {data.announcements?.length > 0 && (
                <i />
              )}
            </button>

            <div className="top-profile">
              <div className="avatar">
                {initials}
              </div>

              <div>
                <b>{user.name}</b>
                <small>{teacher ? 'Teacher' : 'Parent'}</small>
              </div>
            </div>

          </div>
        </header>

        {/* Dashboard content */}
        <div className="content">

          {teacher ? (
            <TeacherPortal
              page={page}
              data={data}
              setPage={setPage}
              onModal={openModal}
              update={update}
              toast={toast}
              query={query}
              setQuery={setQuery}
            />
          ) : (
            <StudentPortal
              page={page}
              data={data}
              setPage={setPage}
            />
          )}

          <footer className="footer">
            <span>© 2026 Northstar International School</span>
            <span>
              Made with <span className="heart">♥</span> for better learning.
            </span>
          </footer>

        </div>
      </main>

      {/* Homework and announcement modal */}
      {modal && (
        <div
          className="modal-backdrop"
          onClick={closeModal}
        >

          <div
            className="modal"
            onClick={event => event.stopPropagation()}
          >

            <div className="modal-head">
              <div>
                <span className="eyebrow">
                  TEACHER WORKSPACE
                </span>

                <h3>
                  {modal === 'homework'
                    ? 'Assign homework'
                    : 'New announcement'}
                </h3>
              </div>

              <button
                className="icon-btn"
                onClick={closeModal}
                aria-label="Close modal"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleModalSubmit}>

              {modal === 'homework' ? (
                <>
                  <label>Assignment title</label>
                  <input
                    name="title"
                    placeholder="e.g. Complete Exercise 5"
                    required
                  />

                  <label>Subject</label>
                  <select name="subject" required defaultValue="">
                    <option value="" disabled>
                      Select subject
                    </option>
                    <option>Mathematics</option>
                    <option>Science</option>
                    <option>English</option>
                    <option>History</option>
                    <option>Geography</option>
                    <option>Computer Science</option>
                  </select>

                  <label>Submission deadline</label>
                  <input
                    type="date"
                    name="due"
                    min={new Date().toISOString().slice(0, 10)}
                    required
                  />
                </>
              ) : (
                <>
                  <label>Announcement title</label>
                  <input
                    name="title"
                    placeholder="Enter announcement title"
                    required
                  />

                  <label>Category</label>
                  <select name="tag" defaultValue="Notice">
                    <option>Notice</option>
                    <option>Event</option>
                    <option>Academic</option>
                    <option>Holiday</option>
                    <option>Important</option>
                  </select>

                  <label>Announcement details</label>
                  <textarea
                    name="body"
                    rows="4"
                    placeholder="Write your announcement..."
                    required
                  />
                </>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="primary">
                  {modal === 'homework' ? (
                    <>
                      <Plus size={16} />
                      Create assignment
                    </>
                  ) : (
                    <>
                      <Megaphone size={16} />
                      Publish announcement
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* Toast notification */}
      {toastMessage && (
        <div className="toast">
          <span>✓</span>
          {toastMessage}
        </div>
      )}

    </div>
  );
}
