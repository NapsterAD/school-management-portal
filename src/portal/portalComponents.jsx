
import React from 'react';
import {
  CheckCircle2,
  Clock3,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';

export function Stat({ icon: Icon, label, value, sub, color = 'blue' }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>
        {Icon && <Icon size={17} />}
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}

export function Panel({ title, action, onAction, children }) {
  return (
    <div className="panel">
      <div className="panel-head">
        <h3>{title}</h3>
        {action && (
          <button className="text-action" onClick={onAction}>
            {action} <ArrowRight size={12} />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

export function Status({ value }) {
  const status = String(value || '').toLowerCase();

  const Icon =
    status === 'present' || status === 'submitted'
      ? CheckCircle2
      : status === 'absent'
        ? AlertCircle
        : Clock3;

  return (
    <span className={`status ${status}`}>
      <Icon size={11} />
      {value}
    </span>
  );
}

export function AttendanceBars({ attendance = [] }) {
  const present = attendance.filter(
    (item) => item.status === 'Present'
  ).length;

  const percentage = attendance.length
    ? Math.round((present / attendance.length) * 100)
    : 0;

  return (
    <div className="attendance-bars">
      <div className="bar-big">
        <strong>{percentage}%</strong>
        <span>Attendance</span>
      </div>

      <div className="bar-days">
        {attendance.slice(0, 6).map((item, index) => (
          <div key={item.date || index}>
            <div className="bar-track">
              <i
                style={{
                  height: item.status === 'Present' ? '100%' : '25%',
                  background:
                    item.status === 'Present' ? '#80b398' : '#d68b95',
                }}
              />
            </div>
            <small>
              {item.date
                ? new Date(item.date).toLocaleDateString('en-IN', {
                    day: 'numeric',
                  })
                : index + 1}
            </small>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StudentTable({ students = [] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>STUDENT</th>
            <th>ROLL NO.</th>
            <th>CLASS</th>
            <th>ATTENDANCE</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <div className="person-cell">
                  <div className="avatar small-avatar">
                    {student.name
                      .split(' ')
                      .map((part) => part[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <b>{student.name}</b>
                </div>
              </td>
              <td>{student.roll}</td>
              <td>{student.class}</td>
              <td>
                <span className="attendance-value">
                  {student.attendance}%
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
