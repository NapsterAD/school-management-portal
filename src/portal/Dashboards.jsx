import React from 'react';
import { ArrowRight, BookOpen, Bus, CalendarCheck, CircleHelp, GraduationCap, Megaphone, Users, Wallet } from 'lucide-react';

import { DEMO_CLASS_ID, DEMO_PARENT_STUDENT_ID, formatAttendanceDate } from './attendance.js';
import { SCHOOL_EMAIL, SCHOOL_PROFILE, schoolCalendar } from '../school.js';
import './portal-dashboards.css';

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});
const dates = new Intl.DateTimeFormat('en-IN', { dateStyle: 'medium', timeZone: 'UTC' });

function DateText({ date }) {
  return <time dateTime={date}>{dates.format(new Date(`${date}T00:00:00Z`))}</time>;
}

function DueDate({ date, today }) {
  if (!date) return 'Due date unavailable';
  if (date === today) return <>Due today, <DateText date={date} /></>;
  return <>{today && date < today ? 'Overdue since ' : 'Due '}<DateText date={date} /></>;
}

function getLatestNotice(announcements) {
  const byLatest = [...announcements].sort((a, b) => b.date.localeCompare(a.date));
  return byLatest.find((notice) => notice.tag === 'Urgent') ?? byLatest[0];
}

function AttentionRow({ category, title, detail, Icon, action, onOpen, primary }) {
  return (
    <li className="dash-attention-row" data-category={category}>
      <span className="dash-task-icon" aria-hidden="true"><Icon size={20} /></span>
      <div className="dash-task-content">
        <p className="dash-category">{category}</p>
        <h3>{title}</h3>
        {detail && <p className="dash-muted">{detail}</p>}
      </div>
      {onOpen && (
        <button className={`dash-action${primary ? ' dash-action-primary' : ''}`} onClick={onOpen} type="button">
          {action} <ArrowRight size={16} aria-hidden="true" />
        </button>
      )}
    </li>
  );
}

function SummaryLink({ label, value, description, onOpen, Icon }) {
  return (
    <button className="dash-summary-link" onClick={onOpen} type="button">
      <Icon size={20} aria-hidden="true" />
      <span className="dash-summary-copy">
        <span className="dash-summary-name">{label}</span>
        <strong>{value}</strong>
        <span className="dash-muted">{description}</span>
      </span>
      <ArrowRight size={17} aria-hidden="true" />
    </button>
  );
}

function StaffTaskRow({ tone, title, detail, action, onOpen, Icon }) {
  return (
    <li className="staff-task-row" data-tone={tone}>
      <span className="staff-task-icon" aria-hidden="true"><Icon size={18} /></span>
      <div className="staff-task-copy">
        <strong>{title}</strong>
        <span>{detail}</span>
      </div>
      <button type="button" className="staff-text-action" onClick={onOpen}>
        {action} <ArrowRight size={15} aria-hidden="true" />
      </button>
    </li>
  );
}

function ParentAcademicSnapshot({ results }) {
  return (
    <section className="dash-panel dash-academic-panel" aria-labelledby="parent-academic-snapshot">
      <div className="dash-panel-head">
        <div>
          <h2 id="parent-academic-snapshot">Academic snapshot</h2>
          <p>Published subject scores in this demo record.</p>
        </div>
      </div>
      <ul className="dash-subject-list">
        {results.map(result => (
          <li key={result.subject}>
            <div><strong>{result.subject}</strong><span>{result.grade}</span></div>
            <meter min="0" max={result.total} value={result.score}>{result.score} of {result.total}</meter>
            <span>{result.score}/{result.total}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function ParentSchedule() {
  return (
    <section className="dash-panel dash-family-schedule" aria-labelledby="parent-family-schedule">
      <div className="dash-panel-head">
        <div>
          <h2 id="parent-family-schedule">Deadlines and events</h2>
          <p>School dates families may need next.</p>
        </div>
        <a className="staff-text-action" href="/calendar">Full calendar <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
      <ol className="dash-date-list">
        {schoolCalendar.slice(0, 3).map(event => (
          <li key={`${event.date}-${event.title}`}>
            <time dateTime={event.date}><strong>{new Date(`${event.date}T00:00:00Z`).getUTCDate()}</strong><span>{new Intl.DateTimeFormat('en-IN', { month: 'short', timeZone: 'UTC' }).format(new Date(`${event.date}T00:00:00Z`))}</span></time>
            <div><span>{event.type}</span><strong>{event.title}</strong><small>{event.time ?? event.audience}</small></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function CommutePlaceholder() {
  return (
    <section className="dash-panel dash-commute-panel" aria-labelledby="parent-commute">
      <span className="dash-commute-icon" aria-hidden="true"><Bus size={23} /></span>
      <div>
        <h2 id="parent-commute">School transport</h2>
        <p>Live route tracking is not connected in this prototype. Contact the school office for route information.</p>
      </div>
      <a className="dash-action" href={`mailto:${SCHOOL_EMAIL}?subject=School%20transport%20information`}>Ask the office</a>
    </section>
  );
}

const teacherSchedule = [
  { time: '08:30', className: 'Class 12-B · Mathematics', room: 'Room 302', status: 'Completed' },
  { time: '09:20', className: 'Class 11-A · Applied mathematics', room: 'Math lab 1', status: 'Completed' },
  { time: '10:15', className: 'Class 10-A · Mathematics', room: 'Room 204', status: 'Current' },
  { time: '11:45', className: 'Class 10-C · Remedial mathematics', room: 'Room 208', status: 'Upcoming' },
];

function TeacherSchedule() {
  return (
    <section className="dash-panel staff-schedule-panel" aria-labelledby="teacher-schedule">
      <div className="dash-panel-head">
        <div><h2 id="teacher-schedule">Today’s class schedule</h2><p>Synthetic timetable for the Teacher workspace prototype.</p></div>
      </div>
      <ol className="staff-schedule-list">
        {teacherSchedule.map(item => (
          <li key={`${item.time}-${item.className}`} data-current={item.status === 'Current' || undefined}>
            <time>{item.time}</time>
            <div><strong>{item.className}</strong><span>{item.room}</span></div>
            <span className="staff-schedule-status">{item.status}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ParentOverview({ data, setPage, attendance = [], today }) {
  const pending = data.homework
    .filter((assignment) => assignment.status === 'Pending')
    .sort((a, b) => a.due.localeCompare(b.due));
  const assignment = pending[0];
  const notice = getLatestNotice(data.announcements);
  const urgent = notice?.tag === 'Urgent';
  const { due, dueDate } = data.fees;
  const primary = urgent ? 'notice' : assignment ? 'assignment' : due > 0 ? 'fee' : 'notice';
  const student = data.students.find(({ id }) => id === DEMO_PARENT_STUDENT_ID);
  const present = attendance.filter((mark) => mark.status === 'Present').length;
  const absent = attendance.filter((mark) => mark.status === 'Absent').length;
  const recorded = present + absent;
  const score = data.results.reduce((sum, item) => sum + item.score, 0);
  const possibleScore = data.results.reduce((sum, item) => sum + item.total, 0);

  const noticeRow = (
    <AttentionRow
      category={urgent ? 'Urgent notice' : 'School notices'}
      title={notice?.title ?? 'No school notices yet'}
      detail={notice && <>Posted <DateText date={notice.date} /></>}
      Icon={Megaphone}
      action="Read notice"
      onOpen={notice && (() => setPage('announcements', `announcement-${notice.id}`))}
      primary={primary === 'notice'}
    />
  );

  return (
    <div className="portal-dashboard dash-parent">
      {student && (
        <div className="dash-student-context">
          <span className="dash-student-icon"><GraduationCap size={27} aria-hidden="true" /></span>
          <div className="dash-student-copy">
            <strong>{student.name}</strong>
            <span>Class {student.class} · Academic year {SCHOOL_PROFILE.academicYear}</span>
          </div>
          <span className="dash-student-status">Linked student</span>
        </div>
      )}
      <section className="dash-panel" aria-labelledby="parent-priorities">
        <div className="dash-panel-head">
          <h2 id="parent-priorities">Needs attention</h2>
        </div>
        <ul className="dash-attention-list">
          {urgent && noticeRow}
          <AttentionRow
            category="Homework"
            title={assignment?.title ?? 'No pending homework'}
            detail={assignment && <>{assignment.subject} · <DueDate date={assignment.due} today={today} /></>}
            Icon={BookOpen}
            action="View assignment"
            onOpen={assignment && (() => setPage('homework', `homework-${assignment.id}`))}
            primary={primary === 'assignment'}
          />
          <AttentionRow
            category="Fees"
            title={due > 0 ? `${currency.format(due)} outstanding` : 'No fees due'}
            detail={due > 0 && <DueDate date={dueDate} today={today} />}
            Icon={Wallet}
            action="View fee details"
            onOpen={() => setPage('fees')}
            primary={primary === 'fee'}
          />
          {!urgent && noticeRow}
        </ul>
      </section>
      <section className="dash-panel" aria-labelledby="parent-summary">
        <div className="dash-panel-head">
          <h2 id="parent-summary">Progress at a glance</h2>
        </div>
        <div className="dash-summary-grid">
          <SummaryLink
            label="Attendance history"
            value={recorded ? `${Math.round(present / recorded * 100)}% present` : 'No marks yet'}
            description={recorded ? `${present} present of ${recorded} records` : 'Saved days will appear here'}
            onOpen={() => setPage('attendance')}
            Icon={CalendarCheck}
          />
          <SummaryLink
            label="Results"
            value={possibleScore ? `${Math.round(score / possibleScore * 100)}% overall` : 'No results yet'}
            description={possibleScore ? `${data.results.length} subjects recorded` : 'Published results will appear here'}
            onOpen={() => setPage('results')}
            Icon={GraduationCap}
          />
        </div>
      </section>
      <ParentAcademicSnapshot results={data.results} />
      <ParentSchedule />
      <CommutePlaceholder />
    </div>
  );
}

export function TeacherOverview({ data, setPage, onModal, today, summary, activity = [] }) {
  const { present, absent, unmarked, total } = summary;
  const marked = present + absent;
  const notice = getLatestNotice(data.announcements);
  const pendingAssignments = data.homework
    .filter((assignment) => assignment.status === 'Pending')
    .sort((left, right) => left.due.localeCompare(right.due));
  const pendingCount = pendingAssignments.length;
  const overdueCount = pendingAssignments.filter((assignment) => assignment.due < today).length;
  const dueTodayCount = pendingAssignments.filter((assignment) => assignment.due === today).length;

  return (
    <div className="portal-dashboard dash-teacher staff-dashboard">
      <section className="dash-teacher-today" aria-labelledby="teacher-today">
        <div className="dash-today-content">
          <h2 id="teacher-today">Class {DEMO_CLASS_ID} attendance</h2>
          <p className="dash-date"><DateText date={today} /></p>
          <p>{total ? `${marked} of ${total} students recorded` : 'No students are enrolled in this demo class.'}</p>
          <button className="dash-action dash-action-primary" onClick={() => setPage('attendance')} type="button">
            {unmarked ? 'Mark attendance' : 'Review attendance'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
        <dl className="dash-attendance-counts">
          <div><dt>Progress</dt><dd>{total ? `${marked}/${total}` : '—'}</dd></div>
          <div data-tone="present"><dt>Present</dt><dd>{present}</dd></div>
          <div data-tone="absent"><dt>Absent</dt><dd>{absent}</dd></div>
          <div><dt>Unmarked</dt><dd>{unmarked}</dd></div>
        </dl>
      </section>

      <TeacherSchedule />

      <section className="dash-panel staff-shortcuts-panel" aria-labelledby="teacher-actions">
        <div className="dash-panel-head">
          <h2 id="teacher-actions">Classroom actions</h2>
        </div>
        <div className="staff-action-list">
          <button type="button" className="staff-action-row" onClick={() => onModal('homework')}>
            <BookOpen size={18} aria-hidden="true" /><span><strong>Assign homework</strong><small>{pendingCount} currently pending</small></span><ArrowRight size={16} aria-hidden="true" />
          </button>
          <button type="button" className="staff-action-row" onClick={() => setPage('students')}>
            <Users size={18} aria-hidden="true" /><span><strong>Open student roster</strong><small>{total} enrolled students</small></span><ArrowRight size={16} aria-hidden="true" />
          </button>
          <button type="button" className="staff-action-row" onClick={() => onModal('announcement')}>
            <Megaphone size={18} aria-hidden="true" /><span><strong>Publish announcement</strong><small>Share a class update</small></span><ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="dash-panel staff-attention-panel" aria-labelledby="teacher-attention">
        <div className="dash-panel-head">
          <h2 id="teacher-attention">Homework and notices</h2>
        </div>
        <ul className="staff-task-list">
          <StaffTaskRow
            tone={overdueCount ? 'danger' : pendingCount ? 'warning' : 'success'}
            title={`${pendingCount} pending assignments`}
            detail={`${overdueCount} overdue · ${dueTodayCount} due today`}
            action="Review homework"
            onOpen={() => setPage('homework')}
            Icon={BookOpen}
          />
          {notice && (
            <StaffTaskRow
              tone={notice.tag === 'Urgent' ? 'danger' : 'info'}
              title={notice.title}
              detail={`${notice.tag} · Published ${dates.format(new Date(`${notice.date}T00:00:00Z`))}`}
              action="Read notice"
              onOpen={() => setPage('announcements', `announcement-${notice.id}`)}
              Icon={Megaphone}
            />
          )}
        </ul>
      </section>

      <section className="dash-panel staff-activity-panel" aria-labelledby="teacher-activity">
        <div className="dash-panel-head">
          <div><h2 id="teacher-activity">Recent activity</h2><p>Saved changes and reviewed registers in this demo session.</p></div>
        </div>
        {activity.length ? (
          <ol className="staff-activity-list">
            {activity.slice(0, 5).map(item => (
              <li key={item.id}>
                <span>{item.text}</span>
                <time dateTime={item.date}>{dates.format(new Date(`${item.date}T00:00:00Z`))}</time>
              </li>
            ))}
          </ol>
        ) : <p className="dash-muted">Saved attendance and classroom changes will appear here.</p>}
      </section>
    </div>
  );
}

export function Fees({ data, today }) {
  const { tuition, transport, paid, due, dueDate, tuitionPaidOn } = data.fees;

  return (
    <div className="portal-dashboard dash-fees">
      <section className="dash-panel" aria-labelledby="fees-summary">
        <div className="dash-panel-head"><h2 id="fees-summary">Fee summary</h2></div>
        <dl className="dash-fee-total">
          <div>
            <dt>Outstanding balance</dt>
            <dd>
              <strong>{currency.format(due)}</strong>
              <span className="dash-muted">{due > 0 ? <DueDate date={dueDate} today={today} /> : 'No payment due'}</span>
            </dd>
          </div>
          <div><dt>Payments recorded</dt><dd><strong>{currency.format(paid)}</strong></dd></div>
        </dl>
      </section>
      <section className="dash-panel" aria-labelledby="fees-breakdown">
        <div className="dash-panel-head"><h2 id="fees-breakdown">Fee breakdown</h2></div>
        <dl className="dash-fee-breakdown">
          <div>
            <dt>
              Tuition
              {tuitionPaidOn && paid >= tuition && <span className="dash-muted">Paid <DateText date={tuitionPaidOn} /></span>}
            </dt>
            <dd>{currency.format(tuition)}</dd>
          </div>
          <div><dt>Transport</dt><dd>{currency.format(transport)}</dd></div>
        </dl>
      </section>
      <section className="dash-panel dash-fee-help" aria-labelledby="fees-support">
        <div className="dash-panel-head"><h2 id="fees-support">Payments and receipts</h2></div>
        <p className="dash-muted">The demo shows sample balances. Contact the school office for payment instructions or to request a receipt.</p>
        <a className="dash-action dash-action-primary" href={`mailto:${SCHOOL_EMAIL}?subject=School%20fees%20and%20receipts`}>
          <CircleHelp size={17} aria-hidden="true" /> Contact the school office
        </a>
      </section>
    </div>
  );
}
