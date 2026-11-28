
import React from 'react';
import {
  CalendarCheck,
  BookOpen,
  GraduationCap,
  Wallet,
  Megaphone,
  TrendingUp,
  CheckCircle2,
  ChevronRight,
  BookMarked,
  Clock3,
  CalendarDays,
} from 'lucide-react';

import { money, dateLabel } from './portalData';

import {
  Stat,
  Panel,
  Status,
  AttendanceBars,
} from './portalComponents';

export default function StudentPortal({ page, data, setPage }) {
  switch (page) {
    case 'overview':
      return <ParentOverview data={data} setPage={setPage} />;
    case 'attendance':
      return <Attendance data={data} />;
    case 'homework':
      return <Homework data={data} />;
    case 'results':
      return <Results data={data} />;
    case 'fees':
      return <Fees data={data} />;
    case 'announcements':
      return <Announcements data={data} />;
    default:
      return <ParentOverview data={data} setPage={setPage} />;
  }
}

function ParentOverview({ data, setPage }) {
  const pending = data.homework.filter(h => h.status === 'Pending').length;

  return (
    <>
      {/* Parent page heading */}
      <div className="page-heading">
        <div>
          <span className="eyebrow">PARENT WORKSPACE / OVERVIEW</span>
          <h1>Welcome back, Ritika</h1>
          <p>Here’s your child’s school update at a glance.</p>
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

      <div className="student-banner">
        <div className="student-avatar">AK</div>
        <div className="student-info">
          <span>YOUR CHILD</span>
          <h2>Aarav Kumar</h2>
          <p>Grade 8 · Section A &nbsp; • &nbsp; Roll No. 12 &nbsp; • &nbsp; Student ID NS-1042</p>
        </div>
        <div className="banner-right">
          <span>CLASS TEACHER</span>
          <b>Mr. Arjun Mehta</b>
          <small>arjun.mehta@northstar.edu</small>
        </div>
      </div>

      <div className="stats-grid">
        <Stat label="Attendance" value="96.4%" sub="↑ 2.4% this month" icon={CalendarCheck} color="green" />
        <Stat label="Homework pending" value={pending} sub="Keep up the good work" icon={BookOpen} color="purple" />
        <Stat label="Average score" value="90.2%" sub="↑ 4.5% from last term" icon={TrendingUp} color="orange" />
        <Stat label="Fees due" value={money(data.fees.due)} sub="Due by 30 November" icon={Wallet} color="rose" />
      </div>

      <div className="dashboard-grid">
        <Panel title="Recent homework" action="View all" onAction={() => setPage('homework')}>
          {data.homework.slice(0, 3).map(h => (
            <div className="homework-row" key={h.id}>
              <div className="subject-icon"><BookMarked size={18} /></div>
              <div className="row-main">
                <b>{h.title}</b>
                <small>{h.subject} · Due {dateLabel(h.due)}</small>
              </div>
              <Status value={h.status} />
            </div>
          ))}
        </Panel>

        <Panel title="Latest announcements">
          <div className="announcement-mini">
            {data.announcements.slice(0, 3).map(a => (
              <div className="mini-ann" key={a.id}>
                <div className="ann-date">
                  {new Date(a.date + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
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

      <div className="bottom-grid">
        <Panel title="Recent attendance" action="Full report" onAction={() => setPage('attendance')}>
          <AttendanceBars attendance={data.attendance} />
        </Panel>

        <Panel title="Fee summary" action="Fee details" onAction={() => setPage('fees')}>
          <div className="fee-summary">
            <div><span>Total paid</span><b>{money(data.fees.paid)}</b></div>
            <div><span>Outstanding</span><b className="rose-text">{money(data.fees.due)}</b></div>
            <div className="progress">
              <i style={{ width: `${data.fees.paid / (data.fees.paid + data.fees.due) * 100}%` }} />
            </div>
            <small>Tuition fee paid · Transport fee pending</small>
          </div>
        </Panel>
      </div>
    </>
  );
}

function Attendance({ data }) {
  const present = data.attendance.filter(a => a.status === 'Present').length;
  const absent = data.attendance.length - present;
  const percentage = data.attendance.length ? Math.round(present / data.attendance.length * 100) : 0;

  return (
    <>
      <div className="stats-grid">
        <Stat label="Attendance percentage" value={`${percentage}%`} sub="Based on recorded days" icon={CalendarCheck} color="green" />
        <Stat label="Days present" value={present} sub="Recorded attendance" icon={CheckCircle2} color="blue" />
        <Stat label="Days absent" value={absent} sub="Recorded attendance" icon={Clock3} color="rose" />
      </div>

      <Panel title="Attendance history">
        <div className="table-wrap">
          <table>
            <thead><tr><th>DATE</th><th>STATUS</th></tr></thead>
            <tbody>
              {data.attendance.map((a, index) => (
                <tr key={a.date || index}>
                  <td>{dateLabel(a.date)}</td>
                  <td><Status value={a.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Homework({ data }) {
  return (
    <>
      <div className="toolbar">
        <div><b>Your assignments</b><p>Stay on top of upcoming work and due dates.</p></div>
      </div>

      <div className="stats-grid compact-stats">
        <Stat label="Total assignments" value={data.homework.length} sub="This term" icon={BookOpen} />
        <Stat label="Pending" value={data.homework.filter(h => h.status === 'Pending').length} sub="Awaiting completion" icon={Clock3} color="orange" />
        <Stat label="Submitted" value={data.homework.filter(h => h.status === 'Submitted').length} sub="Completed assignments" icon={CheckCircle2} color="green" />
      </div>

      <Panel title="All homework">
        <div className="table-wrap">
          <table>
            <thead><tr><th>ASSIGNMENT</th><th>SUBJECT</th><th>DUE DATE</th><th>STATUS</th></tr></thead>
            <tbody>
              {data.homework.map(h => (
                <tr key={h.id}>
                  <td><b>{h.title}</b></td>
                  <td>{h.subject}</td>
                  <td>{dateLabel(h.due)}</td>
                  <td><Status value={h.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}

function Results({ data }) {
  const avg = data.results.length
    ? Math.round(data.results.reduce((total, item) => total + item.score, 0) / data.results.length)
    : 0;

  return (
    <>
      <div className="result-banner">
        <div>
          <span>TERM 2 · ACADEMIC YEAR 2026–27</span>
          <h2>Excellent progress, Aarav!</h2>
          <p>Keep up the consistent effort. Your hard work is showing.</p>
        </div>
        <div className="score-circle"><strong>{avg}%</strong><small>AVERAGE</small></div>
      </div>

      <div className="stats-grid">
        <Stat label="Overall percentage" value={`${avg}%`} sub="Excellent performance" icon={TrendingUp} color="green" />
        <Stat label="Subjects" value={data.results.length} sub="Included in this report" icon={BookOpen} />
        <Stat label="Highest score" value={`${Math.max(0, ...data.results.map(x => x.score))}%`} sub="Highest subject score" icon={GraduationCap} color="purple" />
        <Stat label="Overall grade" value="A" sub="Very good" icon={CheckCircle2} color="orange" />
      </div>

      <Panel title="Subject-wise performance">
        <div className="result-list">
          {data.results.map(r => (
            <div className="result-row" key={r.subject}>
              <div className="result-subject"><b>{r.subject}</b><small>{r.score} out of {r.total} marks</small></div>
              <div className="result-progress"><i style={{ width: `${r.score / r.total * 100}%` }} /></div>
              <b className="result-score">{r.score}%</b>
              <span className="grade">{r.grade}</span>
            </div>
          ))}
        </div>
      </Panel>

      <p className="muted small-note">This is sample report-card data for demonstration purposes.</p>
    </>
  );
}

function Fees({ data }) {
  const total = data.fees.tuition + data.fees.transport;

  return (
    <>
      <div className="fee-hero">
        <div>
          <span>ACADEMIC YEAR 2026–27</span>
          <h2>Fee account summary</h2>
          <p>Keep track of payments and upcoming dues.</p>
        </div>
        <div>
          <small>OUTSTANDING BALANCE</small>
          <strong>{money(data.fees.due)}</strong>
          <span className="due-chip">Due 30 November 2026</span>
        </div>
      </div>

      <div className="stats-grid">
        <Stat label="Total fee" value={money(total)} sub="For the current term" icon={Wallet} />
        <Stat label="Amount paid" value={money(data.fees.paid)} sub="Payment received" icon={CheckCircle2} color="green" />
        <Stat label="Balance due" value={money(data.fees.due)} sub="Please pay by due date" icon={Clock3} color="rose" />
      </div>

      <Panel title="Fee breakdown">
        <div className="table-wrap">
          <table>
            <thead><tr><th>FEE DESCRIPTION</th><th>AMOUNT</th><th>STATUS</th></tr></thead>
            <tbody>
              <tr><td><b>Tuition fee</b><small className="table-sub">Term 2 · Grade 8</small></td><td>{money(data.fees.tuition)}</td><td><Status value="Submitted" /></td></tr>
              <tr><td><b>Transport fee</b><small className="table-sub">Term 2 · School bus</small></td><td>{money(data.fees.transport)}</td><td><Status value="Pending" /></td></tr>
            </tbody>
          </table>
        </div>
        <div className="payment-foot">
          <div><span>Payment history</span><p>Tuition fee · Received 10 October 2026</p></div>
        </div>
      </Panel>

      <p className="muted small-note">Demo portal: payment processing is not connected. Please contact the school office to make a payment.</p>
    </>
  );
}

function Announcements({ data }) {
  return (
    <>
      <div className="toolbar">
        <div><b>School notices & updates</b><p>Stay informed about everything happening at Northstar.</p></div>
      </div>

      <div className="announcement-list">
        {data.announcements.map(a => (
          <article className="announcement-card" key={a.id}>
            <div className="announcement-icon"><Megaphone size={20} /></div>
            <div className="announcement-content">
              <div className="announcement-meta"><span className="tag">{a.category}</span><span>{dateLabel(a.date)}</span></div>
              <h3>{a.title}</h3>
              <p>{a.message}</p>
              <small>Posted by School Administration</small>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
