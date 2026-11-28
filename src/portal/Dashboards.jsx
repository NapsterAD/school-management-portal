import React from 'react';
import { ArrowRight, BookOpen, CalendarCheck, CircleHelp, Clock3, GraduationCap, Megaphone, Users, Wallet } from 'lucide-react';

import { DEMO_CLASS_ID, DEMO_PARENT_STUDENT_ID, formatAttendanceDate } from './attendance.js';
import { SCHOOL_EMAIL, SCHOOL_PROFILE } from '../school.js';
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
          <div><span>Class {student.class}</span><strong>{student.name}</strong></div>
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
          <h2 id="parent-summary">School summary</h2>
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
      <div className="staff-context-strip" aria-label="Class context">
        <span><strong>Class {DEMO_CLASS_ID}</strong> Homeroom</span>
        <span>{total} students</span>
        <span>{SCHOOL_PROFILE.academicYear}</span>
        <span className="staff-context-status">{unmarked ? `${unmarked} attendance items need attention` : 'Attendance complete'}</span>
      </div>

      <section className="dash-teacher-today" aria-labelledby="teacher-today">
        <div className="dash-today-content">
          <p className="dash-category">Today · <DateText date={today} /></p>
          <h2 id="teacher-today">Class {DEMO_CLASS_ID} attendance</h2>
          <p>{total ? `${marked} of ${total} students recorded` : 'No students are enrolled in this demo class.'}</p>
          <button className="dash-action dash-action-primary" onClick={() => setPage('attendance')} type="button">
            {unmarked || !marked ? 'Mark attendance' : 'Review attendance'} <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
        <dl className="dash-attendance-counts">
          <div data-tone="present"><dt>Present</dt><dd>{present}</dd></div>
          <div data-tone="absent"><dt>Absent</dt><dd>{absent}</dd></div>
          <div><dt>Unmarked</dt><dd>{unmarked}</dd></div>
        </dl>
      </section>

      <div className="staff-overview-grid">
        <section className="dash-panel staff-attention-panel" aria-labelledby="teacher-attention">
          <div className="dash-panel-head">
            <div><h2 id="teacher-attention">Needs attention</h2><p>Items that affect today’s classroom work appear first.</p></div>
          </div>
          <ul className="staff-task-list">
            <StaffTaskRow
              tone={unmarked ? 'warning' : 'success'}
              title={unmarked ? `${unmarked} students unmarked` : 'Attendance complete'}
              detail={`Class ${DEMO_CLASS_ID} · ${formatAttendanceDate(today)}`}
              action={unmarked ? 'Mark attendance' : 'Review'}
              onOpen={() => setPage('attendance')}
              Icon={CalendarCheck}
            />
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

        <section className="dash-panel staff-shortcuts-panel" aria-labelledby="teacher-actions">
          <div className="dash-panel-head">
            <div><h2 id="teacher-actions">Classroom actions</h2><p>Common tasks for Class {DEMO_CLASS_ID}.</p></div>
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
          <div className="staff-session-note">
            <Clock3 size={17} aria-hidden="true" />
            <span>Use Review to confirm saved attendance before the end of the school day.</span>
          </div>
        </section>
      </div>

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
