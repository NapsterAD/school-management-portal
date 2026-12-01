import React, { useState } from 'react';
import { ArrowLeft, BadgeCheck, BookOpen, Bus, CalendarCheck, FileText, GraduationCap, IdCard, Save, WalletCards } from 'lucide-react';
import { admissions, courses, examRows, feeLedger, money, payroll, vehicles, visitors } from './operationsData.js';

function DetailShell({ icon: Icon, title, subtitle, status, children, audit, onBack }) {
  return (
    <div className="ops-detail-view">
      <button className="ops-detail-back" type="button" onClick={onBack}><ArrowLeft size={17} aria-hidden="true" /> Back to module</button>
      <header className="ops-detail-header">
        <span aria-hidden="true"><Icon size={24} /></span>
        <div><h2>{title}</h2><p>{subtitle}</p></div>
        {status && <strong>{status}</strong>}
      </header>
      <div className="ops-detail-layout">
        <section className="ops-detail-form" aria-label={`${title} review`}>{children}</section>
        <aside className="ops-detail-audit" aria-labelledby="record-activity-title">
          <h3 id="record-activity-title">Record activity</h3>
          {audit.length ? (
            <ol>{audit.slice(0, 6).map(event => <li key={event.id}><strong>{event.summary}</strong><span>{event.actor} · {new Date(event.at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span></li>)}</ol>
          ) : <p>No saved demo activity for this record.</p>}
        </aside>
      </div>
    </div>
  );
}

function ReviewForm({ statusLabel, status, setStatus, options, note, setNote, onSubmit, submitLabel = 'Save review', children }) {
  return (
    <form className="ops-review-form" onSubmit={onSubmit}>
      {children}
      <label><span>{statusLabel}</span><select value={status} onChange={event => setStatus(event.target.value)}>{options.map(option => <option key={option}>{option}</option>)}</select></label>
      <label><span>Internal demo note</span><textarea rows="5" value={note} onChange={event => setNote(event.target.value)} placeholder="Add context for the next reviewer" /></label>
      <p className="ops-form-boundary">This saves only to this browser demo and creates an audit entry.</p>
      <button className="ops-button ops-button-primary" type="submit"><Save size={17} aria-hidden="true" /> {submitLabel}</button>
    </form>
  );
}

export default function OperationDetail({ moduleId, recordId, state, onBack, onSave }) {
  const audit = state.audit.filter(event => event.entityId === recordId);

  if (moduleId === 'admissions') {
    const record = admissions.find(item => item.id === recordId);
    const saved = state.applicationStages[recordId];
    if (!record) return null;
    return <AdmissionsDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'learning') {
    const record = courses.find(item => item.id === recordId);
    const saved = state.courseReviews[recordId];
    if (!record) return null;
    return <LearningDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'exams') {
    const record = examRows.find(item => item.roll === recordId);
    const saved = state.examReviews[recordId];
    if (!record) return null;
    return <ExamDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'fees') {
    const record = feeLedger.find(item => item.receipt === recordId);
    const saved = state.feeRequests[recordId];
    if (!record) return null;
    return <FeeDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'transport') {
    const record = vehicles.find(item => item.route === recordId);
    const saved = state.routeNotes[recordId];
    if (!record) return null;
    return <TransportDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'hr') {
    const record = payroll.find(item => item.id === recordId);
    const saved = state.hrCases[recordId];
    if (!record) return null;
    return <HrDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  if (moduleId === 'security') {
    const record = visitors.find(item => item.pass === recordId);
    const saved = state.visitorReviews[recordId];
    if (!record) return null;
    return <SecurityDetail record={record} saved={saved} audit={audit} onBack={onBack} onSave={onSave} />;
  }
  return null;
}

function AdmissionsDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.stage ?? record.stage);
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={FileText} title={record.name} subtitle={`${record.id} · ${record.grade} · Owner ${record.owner}`} status={status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Application stage" status={status} setStatus={setStatus} options={['New enquiry', 'Documents', 'Interview', 'Decision']} note={note} setNote={setNote} onSubmit={event => { event.preventDefault(); onSave({ kind: 'application-stage', entityId: record.id, payload: { stage: status, note }, summary: `Moved ${record.name} to ${status}` }); }}><dl className="ops-detail-facts"><div><dt>Last updated</dt><dd>{record.updated}</dd></div><div><dt>Current owner</dt><dd>{record.owner}</dd></div></dl></ReviewForm></DetailShell>;
}

function LearningDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.status ?? 'Ready for review');
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={BookOpen} title={record.title} subtitle={`${record.id} · ${record.teacher}`} status={status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Course review" status={status} setStatus={setStatus} options={['Ready for review', 'Reviewed', 'Needs follow-up']} note={note} setNote={setNote} onSubmit={event => { event.preventDefault(); onSave({ kind: 'course-review', entityId: record.id, payload: { status, note }, summary: `Set ${record.id} to ${status}` }); }}><dl className="ops-detail-facts"><div><dt>Lessons</dt><dd>{record.lessons}</dd></div><div><dt>Completion</dt><dd>{record.completion}%</dd></div><div><dt>Next activity</dt><dd>{record.next}</dd></div></dl></ReviewForm></DetailShell>;
}

function ExamDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.status ?? record.status);
  const [note, setNote] = useState(saved?.note ?? '');
  const scores = [record.maths, record.science, record.english].filter(Number.isFinite);
  const average = Math.round(scores.reduce((total, score) => total + score, 0) / scores.length);
  return <DetailShell icon={GraduationCap} title={`${record.name} report preview`} subtitle={`Class 8-A · Roll ${record.roll} · Synthetic marks`} status={status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Report readiness" status={status} setStatus={setStatus} options={['Review', 'Ready', 'Needs correction']} note={note} setNote={setNote} submitLabel="Save report review" onSubmit={event => { event.preventDefault(); onSave({ kind: 'exam-review', entityId: record.roll, payload: { status, note }, summary: `Reviewed ${record.name}'s report as ${status}` }); }}><dl className="ops-detail-facts"><div><dt>Mathematics</dt><dd>{record.maths ?? 'Missing'}</dd></div><div><dt>Science</dt><dd>{record.science}</dd></div><div><dt>English</dt><dd>{record.english}</dd></div><div><dt>Average</dt><dd>{average}%</dd></div></dl></ReviewForm></DetailShell>;
}

function FeeDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.request ?? 'Receipt copy');
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={WalletCards} title={record.item} subtitle={`${record.receipt} · ${record.date}`} status={record.status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Prepare request" status={status} setStatus={setStatus} options={['Receipt copy', 'Ledger correction', 'Payment instructions']} note={note} setNote={setNote} submitLabel="Save request draft" onSubmit={event => { event.preventDefault(); onSave({ kind: 'fee-request', entityId: record.receipt, payload: { request: status, note }, summary: `Prepared ${status.toLowerCase()} for ${record.receipt}` }); }}><dl className="ops-detail-facts"><div><dt>Recorded amount</dt><dd>{money(record.amount)}</dd></div><div><dt>Mode</dt><dd>{record.mode}</dd></div></dl><p className="ops-form-boundary">No payment gateway is connected and no money can move from this screen.</p></ReviewForm></DetailShell>;
}

function TransportDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.status ?? record.status);
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={Bus} title={record.route} subtitle={`${record.vehicle} · ${record.driver}`} status={status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Route review" status={status} setStatus={setStatus} options={['On route', 'Delayed', 'At depot', 'Review complete']} note={note} setNote={setNote} onSubmit={event => { event.preventDefault(); onSave({ kind: 'route-note', entityId: record.route, payload: { status, note }, summary: `Updated ${record.route} to ${status}` }); }}><dl className="ops-detail-facts"><div><dt>Progress</dt><dd>{record.progress}%</dd></div><div><dt>Next stop</dt><dd>{record.next}</dd></div></dl></ReviewForm></DetailShell>;
}

function HrDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.caseType ?? 'Payroll review');
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={CalendarCheck} title={record.name} subtitle={`${record.id} · ${record.role}`} status={record.status} audit={audit} onBack={onBack}><ReviewForm statusLabel="HR case" status={status} setStatus={setStatus} options={['Payroll review', 'Salary document', 'Leave review', 'Correction requested']} note={note} setNote={setNote} submitLabel="Save HR case" onSubmit={event => { event.preventDefault(); onSave({ kind: 'hr-case', entityId: record.id, payload: { caseType: status, note }, summary: `Opened ${status.toLowerCase()} for ${record.name}` }); }}><dl className="ops-detail-facts"><div><dt>Gross pay</dt><dd>{money(record.gross)}</dd></div><div><dt>Net pay</dt><dd>{money(record.net)}</dd></div></dl></ReviewForm></DetailShell>;
}

function SecurityDetail({ record, saved, audit, onBack, onSave }) {
  const [status, setStatus] = useState(saved?.status ?? record.status);
  const [note, setNote] = useState(saved?.note ?? '');
  return <DetailShell icon={IdCard} title={record.name} subtitle={`${record.pass} · Host ${record.host}`} status={status} audit={audit} onBack={onBack}><ReviewForm statusLabel="Visitor review" status={status} setStatus={setStatus} options={['On campus', 'Host confirmation', 'Verified', 'Closed']} note={note} setNote={setNote} submitLabel="Save visitor review" onSubmit={event => { event.preventDefault(); onSave({ kind: 'visitor-review', entityId: record.pass, payload: { status, note }, summary: `Updated ${record.name}'s visit to ${status}` }); }}><dl className="ops-detail-facts"><div><dt>Purpose</dt><dd>{record.purpose}</dd></div><div><dt>Entry</dt><dd>{record.time}</dd></div></dl><p className="ops-form-boundary"><BadgeCheck size={16} aria-hidden="true" /> A saved review does not authorise real campus access.</p></ReviewForm></DetailShell>;
}
