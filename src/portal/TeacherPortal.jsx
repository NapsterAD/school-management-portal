
import React, { useState } from 'react';
import {
  GraduationCap,
  Users,
  CalendarCheck,
  BookOpen,
  Megaphone,
  CheckCircle2,
  Clock3,
  Plus,
  Search,
  ChevronRight,
  FileUp,
  X,
  MoreHorizontal,
  CalendarDays,
} from 'lucide-react';

import { dateLabel } from './portalData';

import {
  Stat,
  Panel,
  Status,
  StudentTable,
} from './portalComponents';

export default function TeacherPortal({
  page,
  data,
  setPage,
  onModal,
  update,
  toast,
  query,
  setQuery,
}) {
  switch (page) {
    case 'overview':
      return (
        <TeacherOverview
          data={data}
          setPage={setPage}
          onModal={onModal}
        />
      );

    case 'students':
      return (
        <Students
          data={data}
          query={query}
          setQuery={setQuery}
        />
      );

    case 'attendance':
      return (
        <Attendance data={data} toast={toast} />
      );

    case 'homework':
      return (
        <Homework
          data={data}
          onModal={onModal}
          update={update}
          toast={toast}
        />
      );

    case 'announcements':
      return (
        <Announcements
          data={data}
          onModal={onModal}
        />
      );

    default:
      return (
        <TeacherOverview
          data={data}
          setPage={setPage}
          onModal={onModal}
        />
      );
  }
}

function TeacherOverview({ data, setPage, onModal }) {
  const pending = data.homework.filter(
    h => h.status === 'Pending'
  ).length;

  return (
    <>
      {/* Teacher page heading */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">TEACHER WORKSPACE / OVERVIEW</span>
          <h1>Good morning, Arjun</h1>
          <p>Here’s what’s happening in your classroom today.</p>
        </div>

        <div className="heading-date">
          <CalendarDays size={15} />
          {new Date().toLocaleDateString('en-IN', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      <div className="teacher-banner">
        <div>
          <span>TEACHER WORKSPACE</span>
          <h2>Your classroom, at a glance.</h2>
          <p>
            Small steps every day lead to big achievements.
            Here's your class update.
          </p>
        </div>

        <div className="teacher-graphic">
          <GraduationCap size={76} />
        </div>
      </div>

      <div className="stats-grid">
        <Stat
          label="Total students"
          value={data.students.length}
          sub="Class 8-A · Academic year 2026–27"
          icon={Users}
        />

        <Stat
          label="Present today"
          value="28 / 30"
          sub="93.3% attendance"
          icon={CalendarCheck}
          color="green"
        />

        <Stat
          label="Pending homework"
          value={pending}
          sub="Across all subjects"
          icon={BookOpen}
          color="purple"
        />

        <Stat
          label="Announcements"
          value={data.announcements.length}
          sub="Published this term"
          icon={Megaphone}
          color="orange"
        />
      </div>

      <div className="dashboard-grid">
        <Panel title="Quick actions">
          <div className="quick-actions">
            <button onClick={() => setPage('attendance')}>
              <div className="quick-icon green">
                <CalendarCheck />
              </div>
              <b>Mark attendance</b>
              <small>Record today's attendance</small>
              <ChevronRight />
            </button>

            <button onClick={() => onModal('homework')}>
              <div className="quick-icon purple">
                <FileUp />
              </div>
              <b>Assign homework</b>
              <small>Share work with students</small>
              <ChevronRight />
            </button>

            <button onClick={() => setPage('students')}>
              <div className="quick-icon orange">
                <Users />
              </div>
              <b>View students</b>
              <small>Open class directory</small>
              <ChevronRight />
            </button>

            <button onClick={() => onModal('announcement')}>
              <div className="quick-icon blue">
                <Megaphone />
              </div>
              <b>New announcement</b>
              <small>Share an important update</small>
              <ChevronRight />
            </button>
          </div>
        </Panel>

        <Panel
          title="Class 8-A · Student overview"
          action="View class"
          onAction={() => setPage('students')}
        >
          <StudentTable students={data.students.slice(0, 4)} />
        </Panel>
      </div>

      <div className="bottom-grid">
        <Panel
          title="Recent homework"
          action="Manage homework"
          onAction={() => setPage('homework')}
        >
          {data.homework.slice(0, 3).map(h => (
            <div className="homework-row" key={h.id}>
              <div className="subject-icon">
                <BookOpen size={18} />
              </div>

              <div className="row-main">
                <b>{h.title}</b>
                <small>
                  {h.subject} · Due {dateLabel(h.due)}
                </small>
              </div>

              <Status value={h.status} />
            </div>
          ))}
        </Panel>

        <Panel title="Latest announcements">
          <div className="announcement-mini">
            {data.announcements.slice(0, 2).map(a => (
              <div className="mini-ann" key={a.id}>
                <div className="ann-date">
                  {new Date(a.date + 'T00:00:00').toLocaleDateString(
                    'en-IN',
                    { day: '2-digit', month: 'short' }
                  )}
                </div>

                <div>
                  <b>{a.title}</b>
                  <p>{a.message}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

function Students({ data, query, setQuery }) {
  const filteredStudents = data.students.filter(student =>
    (student.name + ' ' + student.id)
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  return (
    <>
      <div className="toolbar">
        <div>
          <b>Class 8-A student directory</b>
          <p>Student records and classroom overview.</p>
        </div>

        <div className="search-box">
          <Search size={17} />
          <input
            placeholder="Search students..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="stats-grid compact-stats">
        <Stat
          label="Enrolled students"
          value={data.students.length}
          sub="Class 8-A"
          icon={Users}
        />

        <Stat
          label="Average attendance"
          value="94.2%"
          sub="Current academic year"
          icon={CalendarCheck}
          color="green"
        />

        <Stat
          label="Class section"
          value="8-A"
          sub="Academic year 2026–27"
          icon={GraduationCap}
          color="purple"
        />
      </div>

      <Panel title="All students">
        {filteredStudents.length > 0 ? (
          <StudentTable students={filteredStudents} />
        ) : (
          <div className="empty">No students found.</div>
        )}
      </Panel>
    </>
  );
}

function Attendance({ data, toast }) {
  const [records, setRecords] = useState(
    data.students.map(student => ({
      ...student,
      present: true,
    }))
  );

  const [marked, setMarked] = useState(false);

  const mark = (id, present) => {
    setRecords(current =>
      current.map(student =>
        student.id === id
          ? { ...student, present }
          : student
      )
    );

    setMarked(false);
  };

  const save = () => {
    setMarked(true);
    toast('Attendance saved for Class 8-A');
  };

  return (
    <>
      <div className="toolbar">
        <div>
          <b>Class 8-A · Daily attendance</b>
          <p>Mark student attendance for today.</p>
        </div>

        <button className="primary" onClick={save}>
          <CheckCircle2 size={16} /> Save attendance
        </button>
      </div>

      <Panel title="Daily attendance">
        <div className="attendance-count">
          <span>
            {records.filter(r => r.present).length} Present
          </span>

          <span>
            {records.filter(r => !r.present).length} Absent
          </span>

          <span>{records.length} Students</span>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>STUDENT</th>
                <th>STUDENT ID</th>
                <th>ATTENDANCE</th>
              </tr>
            </thead>

            <tbody>
              {records.map(student => (
                <tr key={student.id}>
                  <td>
                    <div className="person-cell">
                      <div className="avatar small-avatar">
                        {student.name
                          .split(' ')
                          .map(x => x[0])
                          .join('')}
                      </div>
                      <b>{student.name}</b>
                    </div>
                  </td>

                  <td>{student.id}</td>

                  <td>
                    <div className="toggle-group">
                      <button
                        className={
                          student.present ? 'chosen-present' : ''
                        }
                        onClick={() => mark(student.id, true)}
                      >
                        Present
                      </button>

                      <button
                        className={
                          !student.present ? 'chosen-absent' : ''
                        }
                        onClick={() => mark(student.id, false)}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {marked && (
          <div className="success-note">
            <CheckCircle2 size={16} />
            Attendance saved locally for this demo.
          </div>
        )}
      </Panel>
    </>
  );
}

function Homework({ data, onModal, update, toast }) {
  return (
    <>
      <div className="toolbar">
        <div>
          <b>Class assignments</b>
          <p>Create and manage work for your students.</p>
        </div>

        <button
          className="primary"
          onClick={() => onModal('homework')}
        >
          <Plus size={16} /> Add homework
        </button>
      </div>

      <div className="stats-grid compact-stats">
        <Stat
          label="Total assignments"
          value={data.homework.length}
          sub="This term"
          icon={BookOpen}
        />

        <Stat
          label="Pending"
          value={data.homework.filter(h => h.status === 'Pending').length}
          sub="Awaiting completion"
          icon={Clock3}
          color="orange"
        />

        <Stat
          label="Submitted"
          value={data.homework.filter(h => h.status === 'Submitted').length}
          sub="Completed assignments"
          icon={CheckCircle2}
          color="green"
        />
      </div>

      <Panel title="All homework">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ASSIGNMENT</th>
                <th>SUBJECT</th>
                <th>DUE DATE</th>
                <th>STATUS</th>
                <th>ACTION</th>
              </tr>
            </thead>

            <tbody>
              {data.homework.map(homework => (
                <tr key={homework.id}>
                  <td>
                    <b>{homework.title}</b>
                    <small className="table-sub">
                      Assigned by you
                    </small>
                  </td>

                  <td>{homework.subject}</td>
                  <td>{dateLabel(homework.due)}</td>
                  <td><Status value={homework.status} /></td>

                  <td>
                    <button
                      className="icon-btn"
                      title="Remove assignment"
                      onClick={() => {
                        update(
                          'homework',
                          data.homework.filter(
                            item => item.id !== homework.id
                          )
                        );

                        toast('Assignment removed');
                      }}
                    >
                      <X size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Announcements({ data, onModal }) {
  return (
    <>
      <div className="toolbar">
        <div>
          <b>School notices & updates</b>
          <p>Stay informed about everything happening at Northstar.</p>
        </div>

        <button
          className="primary"
          onClick={() => onModal('announcement')}
        >
          <Plus size={16} /> New announcement
        </button>
      </div>

      <div className="announcement-list">
        {data.announcements.map(announcement => (
          <article
            className="announcement-card"
            key={announcement.id}
          >
            <div className="announcement-icon">
              <Megaphone size={20} />
            </div>

            <div className="announcement-content">
              <div className="announcement-meta">
                <span className="tag">{announcement.category}</span>
                <span>{dateLabel(announcement.date)}</span>
              </div>

              <h3>{announcement.title}</h3>
              <p>{announcement.message}</p>
              <small>Posted by School Administration</small>
            </div>

            <MoreHorizontal size={19} className="muted-icon" />
          </article>
        ))}
      </div>
    </>
  );
}
