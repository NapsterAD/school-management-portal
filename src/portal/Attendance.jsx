import React, { useState } from 'react';
import { Bell, CalendarDays, Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, ClipboardCheck, Download, FileText, MessageSquareText, Search, SlidersHorizontal } from 'lucide-react';
import {
  ATTENDANCE_STATES,
  DEMO_CLASS_ID,
  applyAttendanceChanges,
  formatAttendanceDate,
  getClassStudents,
  getParentAttendance,
  getSavedMarks,
  getSchoolDate,
  getStudentMark,
  summarizeMarks,
} from './attendance.js';
import { downloadCsv, useStoredView } from './staffTools.js';
import './attendance.css';

function AttendanceStat({ label, value, tone }) {
  return (
    <div className="attendance-stat" data-tone={tone}>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

function StudentMark({ student, mark, onChange }) {
  return (
    <li className="attendance-student">
      <div className="attendance-student-name">
        <strong>{student.name}</strong>
        <span>Student ID {student.id}</span>
      </div>
      <fieldset className="attendance-options">
        <legend className="attendance-sr-only">Attendance for {student.name}</legend>
        {ATTENDANCE_STATES.map(option => (
          <label className="attendance-choice" key={option}>
            <input
              type="radio"
              name={`attendance-${student.id}`}
              value={option}
              checked={mark === option}
              onChange={() => onChange(option)}
            />
            <span data-mark={option.toLowerCase()}>
              {mark === option && <Check size={13} aria-hidden="true" />} {option}
            </span>
          </label>
        ))}
      </fieldset>
    </li>
  );
}

function TeacherAttendance({ data, update, date, setDate, drafts, setDrafts, compact }) {
  const [feedback, setFeedback] = useState(null);
  const [utilityStatus, setUtilityStatus] = useState('');
  const [view, setView] = useStoredView('northstar-teacher-attendance-view', 'all', ['all', 'unmarked', 'absent', 'present']);
  const [query, setQuery] = useState('');

  const classId = DEMO_CLASS_ID;
  const students = getClassStudents(data, classId);
  const savedMarks = getSavedMarks(data, classId, date);
  const draft = drafts[date] ?? {};
  const changes = Object.fromEntries(students.filter(({ id }) =>
    draft[id] && draft[id] !== getStudentMark(savedMarks, id),
  ).map(({ id }) => [id, draft[id]]));
  const currentMarks = { ...savedMarks, ...changes };
  const summary = summarizeMarks(students, currentMarks);
  const dirty = Object.keys(changes).length > 0;
  const saveFailed = feedback?.kind === 'error';
  const statusOrder = { Unmarked: 0, Absent: 1, Present: 2 };
  const needle = query.trim().toLowerCase();
  const visibleStudents = students
    .filter((student) => {
      const mark = getStudentMark(currentMarks, student.id);
      const matchesView = view === 'all' || mark.toLowerCase() === view;
      const matchesQuery = (student.name + ' ' + student.id).toLowerCase().includes(needle);
      return matchesView && matchesQuery;
    })
    .sort((left, right) => {
      const statusDifference = statusOrder[getStudentMark(currentMarks, left.id)] - statusOrder[getStudentMark(currentMarks, right.id)];
      return statusDifference || left.roll - right.roll;
    });

  function editMarks(edits) {
    setDrafts(previous => {
      const next = { ...previous[date] };
      for (const [studentId, mark] of Object.entries(edits)) {
        if (mark === getStudentMark(savedMarks, studentId)) delete next[studentId];
        else next[studentId] = mark;
      }
      const remaining = { ...previous };
      if (Object.keys(next).length) remaining[date] = next;
      else delete remaining[date];
      return remaining;
    });
    setFeedback(null);
  }

  function changeDate(value) {
    if (!value) return;
    setDate(value);
    setFeedback(null);
  }

  function moveDate(days) {
    const day = new Date(date + 'T12:00:00+05:30');
    day.setUTCDate(day.getUTCDate() + days);
    changeDate(getSchoolDate(day));
  }

  function save(event) {
    event.preventDefault();
    if (!dirty) return;

    const saved = update(
      'attendanceRecords',
      records => applyAttendanceChanges(records, classId, date, changes),
      `Saved attendance for Class ${classId} · ${formatAttendanceDate(date)}`,
    );
    if (saved) {
      setDrafts(previous => {
        const remaining = { ...previous };
        delete remaining[date];
        return remaining;
      });
      setFeedback({ kind: 'success', message: `Attendance saved for Class ${classId} on ${formatAttendanceDate(date)}.` });
      return;
    }

    setFeedback({ kind: 'error', message: 'Attendance could not be saved. Your marks are still here. Check your browser storage settings and retry.' });
  }

  function exportRoster() {
    downloadCsv(
      `attendance-${classId}-${date}.csv`,
      visibleStudents.map(student => ({
        name: student.name,
        id: student.id,
        roll: student.roll,
        status: getStudentMark(currentMarks, student.id),
      })),
      [
        { key: 'name', label: 'Student' },
        { key: 'id', label: 'Student ID' },
        { key: 'roll', label: 'Roll number' },
        { key: 'status', label: 'Attendance' },
      ],
    );
  }

  return (
    <div className="attendance-workspace">
    <section className="attendance-page" aria-labelledby="attendance-roster-title">
      <header className="attendance-header">
        <div>
          <h2 id="attendance-roster-title">Class {classId}</h2>
          <p className="attendance-date-line">
            <CalendarDays size={16} aria-hidden="true" />
            <time dateTime={date}>{formatAttendanceDate(date, 'full')}</time>
          </p>
        </div>
        <div className="attendance-date-field">
          <label htmlFor="attendance-date">Attendance date</label>
          <div className="attendance-date-controls">
            <button type="button" aria-label="Previous day" onClick={() => moveDate(-1)}>
              <ChevronLeft size={19} aria-hidden="true" />
            </button>
            <input
              id="attendance-date"
              type="date"
              value={date}
              onInput={event => changeDate(event.currentTarget.value)}
            />
            <button type="button" aria-label="Next day" onClick={() => moveDate(1)}>
              <ChevronRight size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <dl className="attendance-summary">
        <AttendanceStat label="Present" value={summary.present} tone="present" />
        <AttendanceStat label="Absent" value={summary.absent} tone="absent" />
        <AttendanceStat label="Unmarked" value={summary.unmarked} />
        <AttendanceStat label="Students" value={summary.total} />
      </dl>

      <form onSubmit={save}>
        <div className="attendance-roster-header">
          <div>
            <h3>Students</h3>
            <p>Only students marked present or absent are counted in recorded attendance.</p>
          </div>
          <button
            className="attendance-action attendance-action-secondary"
            type="button"
            onClick={() => {
              const unmarked = students.filter(({ id }) => getStudentMark(currentMarks, id) === 'Unmarked');
              if (unmarked.length) editMarks(Object.fromEntries(unmarked.map(({ id }) => [id, 'Present'])));
            }}
            aria-disabled={!summary.unmarked}
          >
            <ClipboardCheck size={17} aria-hidden="true" /> Mark unmarked present
          </button>
        </div>

        <details className="attendance-filters" open={!compact}>
          <summary>
            <SlidersHorizontal size={17} aria-hidden="true" />
            <span>Filters and export</span>
            <small>{visibleStudents.length} of {students.length} shown</small>
            <ChevronDown className="attendance-filters-chevron" size={17} aria-hidden="true" />
          </summary>
          <div className="staff-filterbar attendance-filterbar">
            <label className="staff-filter-field">
              <span>Show</span>
              <select value={view} onChange={event => setView(event.currentTarget.value)}>
                <option value="all">All students</option>
                <option value="unmarked">Needs marking</option>
                <option value="absent">Absent</option>
                <option value="present">Present</option>
              </select>
            </label>
            <label className="staff-search-field">
              <span>Find a student</span>
              <span><Search size={16} aria-hidden="true" /><input type="search" value={query} onChange={event => setQuery(event.currentTarget.value)} placeholder="Name or student ID" /></span>
            </label>
            <button className="staff-secondary-action" type="button" onClick={exportRoster}>
              <Download size={16} aria-hidden="true" /> Export view
            </button>
            <span className="staff-view-count" role="status">{visibleStudents.length} of {students.length} shown</span>
          </div>
        </details>

        {!students.length ? (
          <p className="attendance-empty">No students are assigned to this class yet.</p>
        ) : visibleStudents.length ? (
          <ul className="attendance-roster">
            {visibleStudents.map(student => (
              <StudentMark
                key={student.id}
                student={student}
                mark={getStudentMark(currentMarks, student.id)}
                onChange={mark => editMarks({ [student.id]: mark })}
              />
            ))}
          </ul>
        ) : <p className="attendance-empty">No students match this view.</p>}

        <div className="attendance-save-bar" data-unsaved={dirty}>
          <div>
            <p className="attendance-feedback" role="status" aria-atomic="true">
              {feedback?.kind === 'success' ? feedback.message : dirty && !saveFailed ? 'Unsaved attendance changes' : ''}
            </p>
            {saveFailed && <p className="attendance-save-error" role="alert">{feedback.message}</p>}
            {!dirty && !feedback && <p className="attendance-hint">Choose a mark to save changes for this date.</p>}
          </div>
          <button className="attendance-action attendance-action-primary" type="submit" aria-disabled={!dirty}>
            <CheckCircle2 size={18} aria-hidden="true" /> {saveFailed ? 'Retry save' : 'Save attendance'}
          </button>
        </div>
      </form>
    </section>
    <aside className="attendance-side" aria-label="Class attendance context">
      <section className="attendance-side-panel" aria-labelledby="attendance-communication-title">
        <h3 id="attendance-communication-title">Guardian communication</h3>
        <p>Prepare a class update after the register is saved. This prototype does not send messages.</p>
        <div className="attendance-side-actions">
          <button type="button" onClick={() => setUtilityStatus('Guardian update prepared in prototype mode. No message was sent.')}>
            <MessageSquareText size={16} aria-hidden="true" /> Prepare update
          </button>
          <button type="button" onClick={() => setUtilityStatus('Attendance reminder prepared in prototype mode. No notification was sent.')}>
            <Bell size={16} aria-hidden="true" /> Prepare reminder
          </button>
        </div>
        <p className="attendance-utility-status" role="status">{utilityStatus}</p>
      </section>
      <section className="attendance-side-panel" aria-labelledby="attendance-slips-title">
        <div className="attendance-side-heading"><h3 id="attendance-slips-title">Pending parent slips</h3><span>2 demo</span></div>
        <ul className="attendance-slip-list">
          <li><FileText size={17} aria-hidden="true" /><span><strong>Diya Sharma</strong><small>Medical leave · 2 days</small></span><button type="button" onClick={() => setUtilityStatus('Diya Sharma’s synthetic leave slip opened for review.')}>Review</button></li>
          <li><FileText size={17} aria-hidden="true" /><span><strong>Myra Das</strong><small>Family event · 1 day</small></span><button type="button" onClick={() => setUtilityStatus('Myra Das’s synthetic leave slip opened for review.')}>Review</button></li>
        </ul>
      </section>
      <section className="attendance-side-panel" aria-labelledby="attendance-assessment-title">
        <h3 id="attendance-assessment-title">Assessment handoff</h3>
        <p>35 of 38 synthetic score records are ready for academic review.</p>
        <progress max="38" value="35">35 of 38</progress>
        <a href="/operations?module=exams">Open Exams prototype</a>
      </section>
    </aside>
    </div>
  );
}

function ParentAttendance({ data }) {
  const history = getParentAttendance(data);
  const present = history.filter(({ status }) => status === 'Present').length;
  const absent = history.filter(({ status }) => status === 'Absent').length;
  const markedDays = present + absent;
  const attendance = markedDays ? `${Math.round(present / markedDays * 100)}%` : '—';

  return (
    <section className="attendance-page" aria-labelledby="attendance-history-title">
      <header className="attendance-header">
        <div>
          <h2 id="attendance-history-title">Attendance history</h2>
          <p className="attendance-hint">{markedDays ? `${present} present of ${markedDays} records` : 'Recorded attendance for your linked student.'}</p>
        </div>
      </header>

      <dl className="attendance-summary attendance-summary-parent">
        <AttendanceStat label="Attendance" value={attendance} />
        <AttendanceStat label="Present" value={present} tone="present" />
        <AttendanceStat label="Absent" value={absent} tone="absent" />
      </dl>
      {history.length ? (
        <ul className="attendance-roster">
          {history.map(({ date, subject, status }, index) => (
            <li className="attendance-history-item" key={`${date}-${subject}-${index}`}>
              <div>
                <strong><time dateTime={date}>{formatAttendanceDate(date)}</time></strong>
                <span>{subject}</span>
              </div>
              <span className="attendance-history-status" data-mark={status.toLowerCase()}>{status}</span>
            </li>
          ))}
        </ul>
      ) : <p className="attendance-empty">Attendance will appear here when the school records a mark.</p>}
    </section>
  );
}

export default function PortalAttendance({ data, teacher, update, date, setDate, drafts, setDrafts, compact }) {
  return teacher ? (
    <TeacherAttendance data={data} update={update} date={date} setDate={setDate} drafts={drafts} setDrafts={setDrafts} compact={compact} />
  ) : <ParentAttendance data={data} />;
}
