import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BadgeCheck,
  Banknote,
  Bell,
  BookOpen,
  Bus,
  CalendarCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  Download,
  FileBadge,
  FileText,
  GraduationCap,
  IdCard,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareText,
  MoreHorizontal,
  Printer,
  ReceiptIndianRupee,
  Search,
  ShieldCheck,
  Sparkles,
  UserRoundPlus,
  Users,
  WalletCards,
  X,
} from 'lucide-react';

import SchoolBrand from '../SchoolBrand.jsx';
import { SCHOOL_NAME, SCHOOL_PROFILE } from '../school.js';
import AccessGate from '../auth/AccessGate.jsx';
import {
  accessRoleForSession, canAccessDocument, clearDemoSession, getStaffRole, isReadOnlyRole, modulesForRole, readDemoSession,
} from '../auth/demoAuth.js';
import OperationDetail from './OperationDetail.jsx';
import { readOperationsState, writeOperationsChange } from './operationsState.js';
import {
  admissions,
  courses,
  examRows,
  feeLedger,
  money,
  payroll,
  vehicles,
  visitors,
} from './operationsData.js';
import './operations-suite.css';

const modules = [
  { id: 'admissions', label: 'Admissions', short: 'Admissions', description: 'Enquiries, applications and enrollment readiness.', icon: UserRoundPlus, group: 'Workspace' },
  { id: 'learning', label: 'Learning hub', short: 'Learning', description: 'Courses, live classes and assignment progress.', icon: BookOpen, group: 'Academics' },
  { id: 'exams', label: 'Exams & reports', short: 'Exams', description: 'Mark completion and report-card generation.', icon: GraduationCap, group: 'Academics' },
  { id: 'fees', label: 'Accounts & fees', short: 'Fees', description: 'Student ledgers, dues and receipt records.', icon: ReceiptIndianRupee, group: 'Services' },
  { id: 'transport', label: 'Transport', short: 'Transport', description: 'Fleet movement, routes and exceptions.', icon: Bus, group: 'Services' },
  { id: 'hr', label: 'HR & payroll', short: 'HR', description: 'Payroll readiness, leave and salary documents.', icon: Banknote, group: 'Admin' },
  { id: 'security', label: 'Security & passes', short: 'Security', description: 'Visitor approval, check-in and gate passes.', icon: ShieldCheck, group: 'Admin' },
  { id: 'documents', label: 'Document centre', short: 'Documents', description: 'Printable salary slips and gate passes.', icon: FileText, group: 'Admin' },
  { id: 'analytics', label: 'Analytics', short: 'Analytics', description: 'Read-only cross-module trends and audit activity.', icon: BarChart3, group: 'Insights' },
];

const moduleMap = new Map(modules.map(module => [module.id, module]));
const mobileModules = ['admissions', 'learning', 'fees', 'documents'];
const compactQuery = '(max-width: 800px)';

function availableModulesFor(role) {
  const permitted = new Set(modulesForRole(role));
  return modules.filter(module => permitted.has(module.id));
}

function readModule(role) {
  const value = new URLSearchParams(window.location.search).get('module');
  const available = availableModulesFor(role);
  return available.some(module => module.id === value) ? value : available[0]?.id;
}

function readRecord() {
  return new URLSearchParams(window.location.search).get('record') || '';
}

function operationsUrl(role, module, record = '') {
  const url = new URL('/operations', window.location.origin);
  url.searchParams.set('module', module);
  url.searchParams.set('role', role);
  if (record) url.searchParams.set('record', record);
  return url.pathname + url.search;
}

function useCompactOperations() {
  const [compact, setCompact] = useState(() => window.matchMedia(compactQuery).matches);

  useEffect(() => {
    const query = window.matchMedia(compactQuery);
    const onChange = event => setCompact(event.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  return compact;
}

function toneFor(value) {
  const normalized = String(value).toLowerCase();
  if (/paid|ready|approved|processed|campus|complete|present|route/.test(normalized)) return 'success';
  if (/missing|delayed|review|due|new|documents/.test(normalized)) return 'warning';
  return 'info';
}

function Status({ children, tone = toneFor(children) }) {
  return <span className="ops-status" data-tone={tone}>{children}</span>;
}

function Metric({ label, value, detail, icon: Icon, tone = 'indigo' }) {
  return (
    <div className="ops-metric" data-tone={tone}>
      <span className="ops-metric-icon" aria-hidden="true"><Icon size={19} /></span>
      <div><span>{label}</span><strong>{value}</strong>{detail && <small>{detail}</small>}</div>
    </div>
  );
}

function Panel({ title, description, action, children, className = '' }) {
  return (
    <section className={`ops-panel ${className}`.trim()}>
      <header className="ops-panel-head">
        <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
        {action}
      </header>
      {children}
    </section>
  );
}

function Action({ children, onClick, primary = false, icon: Icon, href, disabled = false, type }) {
  const className = `ops-button${primary ? ' ops-button-primary' : ''}`;
  const content = <>{Icon && <Icon size={17} aria-hidden="true" />}{children}</>;
  if (href) return <a className={className} href={href}>{content}</a>;
  return <button className={className} type={type ?? (onClick ? 'button' : 'submit')} onClick={onClick} disabled={disabled}>{content}</button>;
}

function SearchField({ value, onChange, label = 'Search records', placeholder = 'Search by name or ID' }) {
  return (
    <label className="ops-search">
      <span>{label}</span>
      <span><Search size={17} aria-hidden="true" /><input value={value} onChange={event => onChange(event.target.value)} placeholder={placeholder} /></span>
    </label>
  );
}

function Progress({ value, label }) {
  return <div className="ops-progress"><span><span>{label}</span><strong>{value}%</strong></span><progress max="100" value={value}>{value}%</progress></div>;
}

function Empty({ children }) {
  return <p className="ops-empty">{children}</p>;
}

function AdmissionsScreen({ announce, openRecord, state }) {
  const [query, setQuery] = useState('');
  const visible = admissions.filter(row => `${row.name} ${row.id} ${row.grade} ${row.stage}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="ops-screen ops-admissions">
      <section className="ops-hero ops-hero-admissions">
        <div><h2>Enrollment desk</h2><p>Move qualified families from enquiry to a verified enrollment decision.</p></div>
        <Action primary icon={UserRoundPlus} onClick={() => announce('New enquiry form opened in prototype mode.')}>Add enquiry</Action>
        <div className="ops-hero-facts"><span><strong>128</strong> enquiries</span><span><strong>42</strong> applications</span><span><strong>18</strong> decisions due</span></div>
      </section>
      <div className="ops-metric-grid">
        <Metric label="New this week" value="24" detail="6 need first contact" icon={Bell} />
        <Metric label="Documents pending" value="13" detail="Across 9 applications" icon={FileBadge} tone="amber" />
        <Metric label="Interviews" value="8" detail="Next 5 school days" icon={CalendarCheck} tone="green" />
        <Metric label="Seats offered" value="31" detail="Academic year 2027–28" icon={BadgeCheck} tone="navy" />
      </div>
      <div className="ops-layout-main">
        <Panel title="Applicant pipeline" description="Synthetic applications for workflow evaluation." action={<Action icon={Download} onClick={() => announce('Applicant CSV prepared in demo mode.')}>Export</Action>}>
          <div className="ops-filter-row"><SearchField value={query} onChange={setQuery} /><label><span>Stage</span><select defaultValue="all"><option value="all">All stages</option><option>New enquiry</option><option>Documents</option><option>Interview</option><option>Decision</option></select></label></div>
          {visible.length ? <div className="ops-table-wrap"><table className="ops-table"><thead><tr><th scope="col">Applicant</th><th scope="col">Entry</th><th scope="col">Stage</th><th scope="col">Owner</th><th scope="col">Updated</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead><tbody>{visible.map(row => <tr key={row.id}><th scope="row"><strong>{row.name}</strong><small>{row.id}</small></th><td>{row.grade}</td><td><Status>{state.applicationStages[row.id]?.stage ?? row.stage}</Status></td><td>{row.owner}</td><td>{row.updated}</td><td><button className="ops-row-action" type="button" aria-label={`Review ${row.name}`} onClick={() => openRecord(row.id)}><ChevronRight size={18} aria-hidden="true" /></button></td></tr>)}</tbody></table></div> : <Empty>No applications match this search.</Empty>}
        </Panel>
        <aside className="ops-side-stack">
          <Panel title="Intake readiness" description="Sample planning values for interface evaluation."><Progress value={68} label="Grades 1–12" /><dl className="ops-definition-list"><div><dt>Primary</dt><dd>82%</dd></div><div><dt>Middle school</dt><dd>66%</dd></div><div><dt>Senior school</dt><dd>51%</dd></div></dl></Panel>
          <Panel title="Next actions"><ul className="ops-task-list"><li><Clock3 size={17} aria-hidden="true" /><span><strong>Call 6 new enquiries</strong><small>Before 12:30 PM</small></span></li><li><FileBadge size={17} aria-hidden="true" /><span><strong>Verify 9 document sets</strong><small>Owner: admissions desk</small></span></li><li><MessageSquareText size={17} aria-hidden="true" /><span><strong>Send interview reminders</strong><small>8 families</small></span></li></ul></Panel>
        </aside>
      </div>
    </div>
  );
}

function LearningScreen({ announce, openRecord }) {
  const [query, setQuery] = useState('');
  const filtered = courses.filter(course => `${course.title} ${course.teacher}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="ops-screen ops-learning">
      <section className="ops-hero ops-hero-learning"><div><h2>Digital learning hub</h2><p>Course delivery, live teaching and assessed work in one academic queue.</p></div><Action primary icon={Sparkles} onClick={() => announce('Course builder opened in prototype mode.')}>Create course</Action><div className="ops-hero-facts"><span><strong>12</strong> active courses</span><span><strong>4</strong> live today</span><span><strong>23</strong> submissions due</span></div></section>
      <div className="ops-layout-main">
        <Panel title="Active courses" description="Progress and the next teaching action." action={<SearchField value={query} onChange={setQuery} label="Search courses" placeholder="Course or teacher" />}>
          <div className="ops-course-grid">{filtered.map(course => <article className="ops-course" key={course.id}><div className="ops-course-mark"><BookOpen size={22} aria-hidden="true" /></div><div><Status tone="info">{course.id}</Status><h3>{course.title}</h3><p>{course.teacher} · {course.lessons} lessons</p></div><Progress value={course.completion} label="Course completion" /><button type="button" onClick={() => openRecord(course.id)}>{course.next}<ArrowRight size={16} aria-hidden="true" /></button></article>)}</div>
        </Panel>
        <aside className="ops-side-stack">
          <Panel title="Live today"><ol className="ops-timeline"><li><time>09:20</time><div><strong>Class 11-A · Applied mathematics</strong><span>Math lab 1 · Completed</span></div></li><li data-current="true"><time>10:15</time><div><strong>Class 10-A · Mathematics</strong><span>Room 204 · Live session</span></div></li><li><time>11:45</time><div><strong>Class 10-C · Remedial mathematics</strong><span>Room 208 · Upcoming</span></div></li></ol></Panel>
          <Panel title="Submission health"><Progress value={84} label="Submitted on time" /><p className="ops-panel-note">18 submissions need review; 5 learners need a reminder.</p><Action icon={ClipboardCheck} onClick={() => announce('Submission review queue opened.')}>Review submissions</Action></Panel>
        </aside>
      </div>
    </div>
  );
}

function FeesScreen({ announce, openRecord }) {
  const [selected, setSelected] = useState(['tuition', 'transport']);
  const billables = [
    { id: 'tuition', label: 'Term 3 tuition & lab', amount: 42500 },
    { id: 'transport', label: 'School bus · Route 14', amount: 10500 },
    { id: 'meal', label: 'Nutritional dining pass', amount: 6000 },
    { id: 'robotics', label: 'Robotics club module', amount: 4500 },
  ];
  const total = billables.filter(item => selected.includes(item.id)).reduce((sum, item) => sum + item.amount, 0);
  const toggle = id => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : [...current, id]);
  return (
    <div className="ops-screen ops-fees">
      <section className="ops-person-hero"><div className="ops-person-avatar" aria-hidden="true">AK</div><div><h2>Aarav Kumar</h2><p>Class 8-A · Admission NS-2024-0941 · Synthetic account</p></div><Status tone="success">No overdue balance</Status><Action primary icon={WalletCards} onClick={() => openRecord(feeLedger.find(row => row.status !== 'Paid')?.receipt ?? feeLedger[0].receipt)}>Prepare request</Action></section>
      <div className="ops-metric-grid"><Metric label="Current balance" value={money(0)} detail="Cleared 14 Oct 2026" icon={CheckCircle2} tone="green" /><Metric label="Upcoming installment" value={money(42500)} detail="Due 10 Jul 2027" icon={CalendarCheck} tone="amber" /><Metric label="Scholarship credit" value={money(18000)} detail="Applied to 2026–27" icon={BadgeCheck} /><Metric label="Auto-debit" value="•••• 4910" detail="Mandate active" icon={Banknote} tone="navy" /></div>
      <div className="ops-layout-main">
        <Panel title="Institutional fee ledger" description="Sample invoices and receipts for the prototype." action={<><Action icon={Download} onClick={() => announce('Ledger export prepared.')}>Export</Action><Action icon={Printer} onClick={() => window.print()}>Print</Action></>}>
          <div className="ops-table-wrap"><table className="ops-table ops-ledger"><thead><tr><th scope="col">Receipt / invoice</th><th scope="col">Billing item</th><th scope="col">Amount</th><th scope="col">Mode</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead><tbody>{feeLedger.map(row => <tr key={row.receipt}><th scope="row"><strong>{row.receipt}</strong><small>{row.date}</small></th><td>{row.item}</td><td className="ops-number">{money(row.amount)}</td><td>{row.mode}</td><td><Status>{row.status}</Status></td><td><button className="ops-row-action" type="button" aria-label={`Review ${row.receipt}`} onClick={() => openRecord(row.receipt)}><ChevronRight size={18} aria-hidden="true" /></button></td></tr>)}</tbody></table></div>
        </Panel>
        <aside className="ops-side-stack"><Panel title="Prepare a payment request" description="This prototype does not contact a payment gateway."><fieldset className="ops-check-list"><legend>Select billing items</legend>{billables.map(item => <label key={item.id}><input type="checkbox" checked={selected.includes(item.id)} onChange={() => toggle(item.id)} /><span>{item.label}</span><strong>{money(item.amount)}</strong></label>)}</fieldset><div className="ops-pay-total"><span>Selected total</span><strong>{money(total)}</strong></div><Action primary icon={WalletCards} disabled={!total} onClick={() => announce(`Prototype payment request prepared for ${money(total)}. No money was moved.`)}>Prepare request</Action></Panel><Panel title="School accounts desk"><p className="ops-panel-note">For corrections, payment instructions or certified receipts, contact the school office.</p><Action href="mailto:office@northstar.edu" icon={MessageSquareText}>Email accounts</Action></Panel></aside>
      </div>
    </div>
  );
}

function ExamsScreen({ announce, openRecord, state }) {
  const completed = examRows.filter(row => row.status === 'Ready').length;
  return (
    <div className="ops-screen ops-exams">
      <section className="ops-hero ops-hero-exams"><div><h2>Report-card generation</h2><p>Resolve missing marks, validate subject totals and prepare family reports.</p></div><Action primary icon={FileBadge} onClick={() => openRecord(examRows[0].roll)}>Open report preview</Action><div className="ops-hero-facts"><span><strong>{completed}/5</strong> students ready</span><span><strong>14/15</strong> marks entered</span><span><strong>1</strong> exception</span></div></section>
      <div className="ops-metric-grid"><Metric label="Classes reporting" value="18 / 20" detail="Two need review" icon={Users} /><Metric label="Marks complete" value="96%" detail="Across active assessments" icon={ClipboardCheck} tone="green" /><Metric label="Reports ready" value="412" detail="Synthetic student reports" icon={FileBadge} tone="navy" /><Metric label="Moderation flags" value="7" detail="Academic review needed" icon={Bell} tone="amber" /></div>
      <div className="ops-layout-main"><Panel title="Class 8-A · Term 1 results" description="Synthetic marks used for interface testing." action={<div className="ops-inline-fields"><label><span>Assessment</span><select defaultValue="term1"><option value="term1">Term 1</option><option>Unit test</option></select></label><Action icon={Download} onClick={() => announce('Mark sheet export prepared in demo mode.')}>Export</Action></div>}><div className="ops-table-wrap"><table className="ops-table ops-results-table"><thead><tr><th scope="col">Student</th><th scope="col">Maths</th><th scope="col">Science</th><th scope="col">English</th><th scope="col">Average</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead><tbody>{examRows.map(row => { const scores = [row.maths, row.science, row.english].filter(Number.isFinite); const average = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length); return <tr key={row.roll}><th scope="row"><strong>{row.name}</strong><small>Roll {row.roll}</small></th><td>{row.maths ?? '—'}</td><td>{row.science}</td><td>{row.english}</td><td className="ops-number">{average}%</td><td><Status>{state.examReviews[row.roll]?.status ?? row.status}</Status></td><td><button className="ops-row-action" type="button" aria-label={`Review report for ${row.name}`} onClick={() => openRecord(row.roll)}><ChevronRight size={18} aria-hidden="true" /></button></td></tr>; })}</tbody></table></div></Panel><aside className="ops-side-stack"><Panel title="Publishing readiness"><Progress value={80} label="Students ready" /><ul className="ops-task-list"><li><CheckCircle2 size={17} aria-hidden="true" /><span><strong>Subject totals validated</strong><small>14 mark columns</small></span></li><li><Bell size={17} aria-hidden="true" /><span><strong>One mark missing</strong><small>Reyansh · Mathematics</small></span></li><li><FileBadge size={17} aria-hidden="true" /><span><strong>Remarks ready</strong><small>Class teacher complete</small></span></li></ul></Panel><Panel title="Report preview"><div className="ops-report-preview"><strong>Aarav Kumar</strong><span>Overall · 88%</span><Progress value={88} label="Term score" /><p>Consistent academic performance with strong participation in class work.</p></div><Action icon={Printer} onClick={() => openRecord(examRows[0].roll)}>Open preview</Action></Panel></aside></div>
    </div>
  );
}

function TransportScreen({ announce, openRecord, state }) {
  return (
    <div className="ops-screen ops-transport">
      <section className="ops-route-hero"><div><h2>Fleet movement</h2><p>Morning route monitoring · synthetic live state</p></div><Status tone="success">18 of 20 vehicles active</Status><div className="ops-route-line" aria-label="Route 14 progress"><span>Main gate</span><i style={{ '--route-progress': '72%' }} /><span>Green Valley</span></div><strong>Route 14 · 8 min to next stop</strong></section>
      <div className="ops-metric-grid"><Metric label="Vehicles active" value="18 / 20" detail="Two at depot" icon={Bus} tone="green" /><Metric label="Students boarded" value="624" detail="Across morning routes" icon={Users} /><Metric label="Delayed routes" value="1" detail="Route 21 · 14 min" icon={Clock3} tone="amber" /><Metric label="Safety checks" value="20 / 20" detail="Logged before departure" icon={ShieldCheck} tone="navy" /></div>
      <div className="ops-layout-main"><Panel title="Active routes" description="Location values are illustrative and not live GPS data." action={<Action icon={Download} onClick={() => announce('Fleet summary export prepared in demo mode.')}>Export</Action>}><div className="ops-route-list">{vehicles.map(vehicle => <article key={vehicle.route}><div className="ops-route-icon"><Bus size={20} aria-hidden="true" /></div><div><h3>{vehicle.route}</h3><p>{vehicle.vehicle} · {vehicle.driver}</p><Progress value={vehicle.progress} label={vehicle.next} /></div><Status>{state.routeNotes[vehicle.route]?.status ?? vehicle.status}</Status><button type="button" onClick={() => openRecord(vehicle.route)}>View route<ChevronRight size={16} aria-hidden="true" /></button></article>)}</div></Panel><aside className="ops-side-stack"><Panel title="Route 14 stops"><ol className="ops-stop-list"><li data-complete="true"><strong>School campus</strong><span>Departed 07:18</span></li><li data-complete="true"><strong>Bailey Road</strong><span>Departed 07:31</span></li><li data-current="true"><strong>Green Valley</strong><span>Expected in 8 min</span></li><li><strong>Patliputra</strong><span>Expected 08:04</span></li></ol></Panel><Panel title="Operations alerts"><ul className="ops-task-list"><li><Clock3 size={17} aria-hidden="true" /><span><strong>Route 21 delayed</strong><small>Traffic near Bailey Road</small></span></li><li><CheckCircle2 size={17} aria-hidden="true" /><span><strong>Morning inspection complete</strong><small>All active vehicles</small></span></li></ul><Action icon={MessageSquareText} onClick={() => openRecord('Route 21')}>Review delayed route</Action></Panel></aside></div>
    </div>
  );
}

function HrScreen({ announce, openRecord, state }) {
  return (
    <div className="ops-screen ops-hr">
      <section className="ops-person-hero"><div className="ops-person-avatar" aria-hidden="true">RS</div><div><h2>Radhika Sengupta</h2><p>PGT Mathematics · Employee EMP-014 · Senior wing</p></div><Status tone="success">Payroll processed</Status><Action primary icon={FileText} href="/operations-document?type=payslip">View salary slip</Action></section>
      <div className="ops-metric-grid"><Metric label="Monthly payroll" value={money(1842000)} detail="42 staff records" icon={Banknote} /><Metric label="Processed" value="39 / 42" detail="Three need review" icon={CheckCircle2} tone="green" /><Metric label="Leave requests" value="6" detail="Two need action" icon={CalendarCheck} tone="amber" /><Metric label="Compliance" value="Ready" detail="Statutory checklist" icon={ShieldCheck} tone="navy" /></div>
      <div className="ops-layout-main"><Panel title="Payroll register" description="Synthetic staff data for workflow evaluation." action={<Action icon={Download} onClick={() => announce('Payroll register export prepared in demo mode.')}>Export</Action>}><div className="ops-table-wrap"><table className="ops-table"><thead><tr><th scope="col">Employee</th><th scope="col">Role</th><th scope="col">Gross</th><th scope="col">Deductions</th><th scope="col">Net pay</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead><tbody>{payroll.map(row => <tr key={row.id}><th scope="row"><strong>{row.name}</strong><small>{row.id}</small></th><td>{row.role}</td><td className="ops-number">{money(row.gross)}</td><td className="ops-number">{money(row.deductions)}</td><td className="ops-number"><strong>{money(row.net)}</strong></td><td><Status>{state.hrCases[row.id]?.caseType ?? row.status}</Status></td><td><button className="ops-row-action" type="button" aria-label={`Review ${row.name}`} onClick={() => openRecord(row.id)}><ChevronRight size={18} aria-hidden="true" /></button></td></tr>)}</tbody></table></div></Panel><aside className="ops-side-stack"><Panel title="Salary documents"><ul className="ops-document-links"><li><FileText size={20} aria-hidden="true" /><span><strong>November salary slip</strong><small>Official prototype document</small></span><a href="/operations-document?type=payslip">Open</a></li><li><FileBadge size={20} aria-hidden="true" /><span><strong>Printable salary format</strong><small>Blank HR template</small></span><a href="/operations-document?type=salary-format">Open</a></li></ul></Panel><Panel title="HR review"><p className="ops-panel-note">Open an employee to prepare a payroll, salary-document, correction, or leave-review case.</p><Action onClick={() => openRecord(payroll[0].id)}>Open employee review</Action></Panel></aside></div>
    </div>
  );
}

function SecurityScreen({ announce, openRecord, commit, state }) {
  const [name, setName] = useState('');
  const submit = event => { event.preventDefault(); if (!name.trim()) return announce('Enter a visitor name before preparing a pass.', true); const form = new FormData(event.currentTarget); const pass = `VIS-DEMO-${String(Date.now()).slice(-6)}`; const saved = commit({ kind: 'visitor-pass', entityId: pass, payload: { pass, name: name.trim(), purpose: form.get('purpose'), host: form.get('host'), status: 'Prepared' }, summary: `Prepared a demo visitor pass for ${name.trim()}` }); if (saved) setName(''); };
  return (
    <div className="ops-screen ops-security">
      <section className="ops-security-hero"><div><ShieldCheck size={28} aria-hidden="true" /><span><h2>Campus security desk</h2><p>Visitor verification, movement passes and exit records.</p></span></div><Status tone="success">Main gate online</Status><strong>12 visitors on campus</strong></section>
      <div className="ops-metric-grid"><Metric label="On campus" value="12" detail="All passes accounted for" icon={Users} tone="green" /><Metric label="Expected today" value="18" detail="6 not yet checked in" icon={Clock3} /><Metric label="Approvals pending" value="3" detail="Host confirmation needed" icon={Bell} tone="amber" /><Metric label="Passes closed" value="41" detail="Since 07:00 AM" icon={BadgeCheck} tone="navy" /></div>
      <div className="ops-layout-main"><Panel title="Visitor and gate register" description="Synthetic visitor records; not an access-control system." action={<Action icon={Download} onClick={() => announce('Gate register export prepared in demo mode.')}>Export</Action>}><div className="ops-table-wrap"><table className="ops-table"><thead><tr><th scope="col">Visitor</th><th scope="col">Purpose</th><th scope="col">Host</th><th scope="col">Entry</th><th scope="col">Pass</th><th scope="col">Status</th><th scope="col"><span className="sr-only">Action</span></th></tr></thead><tbody>{visitors.map(row => <tr key={row.pass}><th scope="row"><strong>{row.name}</strong><small>{row.pass}</small></th><td>{row.purpose}</td><td>{row.host}</td><td>{row.time}</td><td><a href="/operations-document?type=visitor-pass">Print pass</a></td><td><Status>{state.visitorReviews[row.pass]?.status ?? row.status}</Status></td><td><button className="ops-row-action" type="button" aria-label={`Review visit for ${row.name}`} onClick={() => openRecord(row.pass)}><ChevronRight size={18} aria-hidden="true" /></button></td></tr>)}</tbody></table></div></Panel><aside className="ops-side-stack"><Panel title="Prepare a visitor pass" description="Host approval remains required in a real system."><form className="ops-compact-form" onSubmit={submit}><label><span>Visitor name</span><input value={name} onChange={event => setName(event.target.value)} required /></label><label><span>Purpose</span><select name="purpose" defaultValue="Parent meeting"><option>Parent meeting</option><option>Vendor delivery</option><option>Maintenance</option></select></label><label><span>Host office</span><select name="host" defaultValue="Academic office"><option>Academic office</option><option>Accounts</option><option>Facilities</option></select></label><Action primary icon={IdCard}>Prepare pass</Action></form></Panel><Panel title="Prepared in this browser"><p className="ops-panel-note">{state.visitorPasses.length ? `${state.visitorPasses.length} demo passes prepared. Latest: ${state.visitorPasses[0].pass}.` : 'No new demo passes prepared.'}</p><ul className="ops-document-links"><li><IdCard size={20} aria-hidden="true" /><span><strong>Visitor gate pass</strong><small>Standalone printable document</small></span><a href="/operations-document?type=visitor-pass">Open</a></li><li><FileBadge size={20} aria-hidden="true" /><span><strong>Student gate pass</strong><small>Guardian pickup document</small></span><a href="/operations-document?type=student-gate-pass">Open</a></li></ul></Panel></aside></div>
    </div>
  );
}

function DocumentsScreen({ session }) {
  const documents = [
    { type: 'payslip', title: 'Official salary slip', description: 'Completed employee pay statement for November 2026.', icon: Banknote },
    { type: 'salary-format', title: 'Salary slip format', description: 'Blank printable payroll format for HR review.', icon: FileText },
    { type: 'student-gate-pass', title: 'Student gate pass', description: 'Approved early-departure and guardian pickup record.', icon: FileBadge },
    { type: 'visitor-pass', title: 'Visitor gate pass', description: 'Standalone visitor movement and access record.', icon: IdCard },
  ].filter(document => canAccessDocument(session, document.type));
  return (
    <div className="ops-screen ops-documents">
      <section className="ops-hero ops-hero-documents"><div><h2>Document centre</h2><p>Print-ready prototype documents that inherit one verified school identity.</p></div><div className="ops-hero-facts"><span><strong>{documents.length}</strong> authorised {documents.length === 1 ? 'view' : 'views'}</span><span><strong>A4</strong> print layout</span><span><strong>Demo</strong> watermark</span></div></section>
      <Panel title="Available templates" description="Each document opens in a focused print and Save PDF view."><div className="ops-document-grid">{documents.map(({ type, title, description, icon: Icon }) => <a key={type} href={`/operations-document?type=${type}`}><span><Icon size={24} aria-hidden="true" /></span><div><h3>{title}</h3><p>{description}</p></div><strong>Open document <ArrowRight size={16} aria-hidden="true" /></strong></a>)}</div></Panel>
      <Panel title="Prototype boundaries"><ul className="ops-boundary-list"><li><Check size={17} aria-hidden="true" /> Uses fictional identities and values.</li><li><Check size={17} aria-hidden="true" /> Supports browser print and PDF export.</li><li><X size={17} aria-hidden="true" /> Does not sign, validate, pay, approve, or authorise a real record.</li></ul></Panel>
    </div>
  );
}

function AnalyticsScreen({ state }) {
  const moduleCounts = state.audit.reduce((counts, event) => ({ ...counts, [event.module]: (counts[event.module] ?? 0) + 1 }), {});
  const readyReports = examRows.filter(row => row.status === 'Ready').length;
  const paidValue = feeLedger.filter(row => row.status === 'Paid').reduce((total, row) => total + row.amount, 0);
  return (
    <div className="ops-screen ops-analytics">
      <section className="ops-analytics-summary" aria-labelledby="analytics-summary-title">
        <div><h2 id="analytics-summary-title">Operational pulse</h2><p>Read-only synthetic indicators for product and reporting review.</p></div>
        <Status tone="info">Read only</Status>
      </section>
      <div className="ops-metric-grid">
        <Metric label="Applications" value={String(admissions.length)} detail={`${admissions.filter(row => row.stage === 'Decision').length} decision-stage`} icon={UserRoundPlus} />
        <Metric label="Reports ready" value={`${readyReports} / ${examRows.length}`} detail="Synthetic Class 8-A" icon={GraduationCap} tone="green" />
        <Metric label="Recorded fees" value={money(paidValue)} detail="Paid fixture entries" icon={ReceiptIndianRupee} tone="navy" />
        <Metric label="Demo audit events" value={String(state.audit.length)} detail="Saved in this browser" icon={ClipboardCheck} tone="amber" />
      </div>
      <div className="ops-layout-main">
        <Panel title="Cross-module activity" description="Latest browser-local audit events from staff review flows.">
          {state.audit.length ? <div className="ops-table-wrap"><table className="ops-table"><thead><tr><th scope="col">Activity</th><th scope="col">Module</th><th scope="col">Actor</th><th scope="col">When</th></tr></thead><tbody>{state.audit.slice(0, 12).map(event => <tr key={event.id}><th scope="row">{event.summary}</th><td>{moduleMap.get(event.module)?.label ?? event.module}</td><td>{event.actor}</td><td>{new Date(event.at).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</td></tr>)}</tbody></table></div> : <Empty>No staff demo actions have been saved yet.</Empty>}
        </Panel>
        <aside className="ops-side-stack"><Panel title="Activity by module"><dl className="ops-analytics-breakdown">{modules.filter(module => module.id !== 'analytics').map(module => <div key={module.id}><dt>{module.label}</dt><dd>{moduleCounts[module.id] ?? 0}</dd></div>)}</dl></Panel><Panel title="Data boundary"><p className="ops-panel-note">This view uses synthetic fixtures and browser-local audit events. Production reporting needs approved data definitions, server authorization, retention, and export controls.</p></Panel></aside>
      </div>
    </div>
  );
}

function ModuleScreen({ active, announce, openRecord, state, commit, session }) {
  if (active === 'learning') return <LearningScreen announce={announce} openRecord={openRecord} />;
  if (active === 'fees') return <FeesScreen announce={announce} openRecord={openRecord} />;
  if (active === 'exams') return <ExamsScreen announce={announce} openRecord={openRecord} state={state} />;
  if (active === 'transport') return <TransportScreen announce={announce} openRecord={openRecord} state={state} />;
  if (active === 'hr') return <HrScreen announce={announce} openRecord={openRecord} state={state} />;
  if (active === 'security') return <SecurityScreen announce={announce} openRecord={openRecord} commit={commit} state={state} />;
  if (active === 'documents') return <DocumentsScreen session={session} />;
  if (active === 'analytics') return <AnalyticsScreen state={state} />;
  return <AdmissionsScreen announce={announce} openRecord={openRecord} state={state} />;
}

export default function OperationsSuite() {
  const session = readDemoSession();
  const accessRole = accessRoleForSession(session);
  if (!session || !accessRole) {
    return <AccessGate message="Choose a staff or teacher demo account before opening protected operational records." />;
  }
  return <OperationsWorkspace key={`${session.role}-${accessRole}`} session={session} accessRole={accessRole} />;
}

function OperationsWorkspace({ session, accessRole }) {
  const [active, setActive] = useState(() => readModule(accessRole));
  const [selectedRecord, setSelectedRecord] = useState(readRecord);
  const [operationsState, setOperationsState] = useState(readOperationsState);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const compact = useCompactOperations();
  const menuToggle = useRef(null);
  const drawerClose = useRef(null);
  const availableModules = useMemo(() => availableModulesFor(accessRole), [accessRole]);
  const current = moduleMap.get(active);
  const grouped = useMemo(() => availableModules.reduce((groups, module) => ({ ...groups, [module.group]: [...(groups[module.group] ?? []), module] }), {}), [availableModules]);
  const quickModuleIds = availableModules.length <= 4
    ? availableModules.map(module => module.id)
    : mobileModules.filter(id => availableModules.some(module => module.id === id));
  const teacherAccess = accessRole === 'teacher';
  const roleLabel = teacherAccess ? 'Teacher' : getStaffRole(accessRole).shortLabel;
  const initials = session.name.split(/\s+/).slice(0, 2).map(part => part[0]).join('').toUpperCase();

  useEffect(() => {
    if (drawerOpen) drawerClose.current?.focus();
    if (!compact) setDrawerOpen(false);
  }, [compact, drawerOpen]);

  useEffect(() => {
    const onPopState = () => {
      setActive(readModule(accessRole));
      setSelectedRecord(readRecord());
      setDrawerOpen(false);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [accessRole]);

  useEffect(() => {
    const sync = event => {
      if (event.key === null || event.key === 'northstar-operations-demo-v1') setOperationsState(readOperationsState());
    };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  useEffect(() => {
    document.title = `${current.label} prototype | ${SCHOOL_NAME}`;
    setFeedback(null);
    document.querySelector('#ops-main')?.focus();
  }, [active, current.label, selectedRecord]);

  useEffect(() => {
    const parameters = new URLSearchParams(window.location.search);
    if (parameters.get('module') !== active || parameters.get('role') !== accessRole || (parameters.get('record') || '') !== selectedRecord) {
      window.history.replaceState({}, '', operationsUrl(accessRole, active, selectedRecord));
    }
  }, [accessRole, active, selectedRecord]);

  const navigate = id => {
    if (!availableModules.some(module => module.id === id)) return;
    if (id !== active || selectedRecord) window.history.pushState({}, '', operationsUrl(accessRole, id));
    setActive(id);
    setSelectedRecord('');
    setDrawerOpen(false);
  };
  const openRecord = entityId => {
    window.history.pushState({ operationsRecord: true }, '', operationsUrl(accessRole, active, entityId));
    setSelectedRecord(entityId);
    setFeedback(null);
  };
  const closeRecord = () => {
    if (window.history.state?.operationsRecord) window.history.back();
    else {
      window.history.replaceState({}, '', operationsUrl(accessRole, active));
      setSelectedRecord('');
    }
  };
  const announce = (text, error = false) => setFeedback({ text, error });
  const commit = change => {
    if (isReadOnlyRole(accessRole)) {
      announce('This role has read-only access.', true);
      return false;
    }
    const next = writeOperationsChange({ ...change, module: active }, session);
    if (!next) {
      announce('The browser could not save this demo change. Your entries remain on screen; check storage permissions and try again.', true);
      return false;
    }
    setOperationsState(next);
    announce(`${change.summary}. Saved to this browser demo.`);
    return true;
  };
  const closeDrawer = () => {
    setDrawerOpen(false);
    window.requestAnimationFrame(() => menuToggle.current?.focus());
  };
  const onDrawerKeyDown = event => {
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
  };
  const signOut = () => {
    clearDemoSession();
    window.location.assign(`/portal?role=${teacherAccess ? 'teacher' : 'staff'}`);
  };

  return (
    <div className="ops-app">
      <a className="skip-link" href="#ops-main">Skip to content</a>
      <aside
        className={`ops-sidebar${drawerOpen ? ' open' : ''}`}
        aria-label={drawerOpen ? `${roleLabel} modules` : undefined}
        aria-hidden={compact && !drawerOpen ? true : undefined}
        aria-modal={drawerOpen ? true : undefined}
        inert={compact && !drawerOpen ? true : undefined}
        role={drawerOpen ? 'dialog' : undefined}
        onKeyDown={onDrawerKeyDown}
      >
        <div className="ops-sidebar-brand"><SchoolBrand /><button ref={drawerClose} type="button" onClick={closeDrawer} aria-label="Close module menu"><X size={20} aria-hidden="true" /></button></div>
        <p className="ops-prototype-label">{roleLabel} workspace</p>
        <nav>{Object.entries(grouped).map(([group, items]) => <div className="ops-nav-group" key={group}><h2>{group}</h2>{items.map(({ id, label, icon: Icon }) => <button key={id} type="button" aria-current={active === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={18} aria-hidden="true" />{label}</button>)}</div>)}</nav>
        <div className="ops-sidebar-links"><a href={teacherAccess ? '/portal?role=teacher' : '/portal?role=staff'}><LayoutDashboard size={17} aria-hidden="true" /> {teacherAccess ? 'Teacher portal' : 'Switch account'}</a><button type="button" onClick={signOut}><LogOut size={17} aria-hidden="true" /> Sign out</button><a href="/"><ArrowLeft size={17} aria-hidden="true" /> Public website</a></div>
      </aside>
      {drawerOpen && <button className="ops-scrim" type="button" aria-label="Close module menu" onClick={closeDrawer} />}
      <div className="ops-main-area" inert={drawerOpen ? true : undefined}>
        <header className="ops-topbar"><button ref={menuToggle} className="ops-menu-button" type="button" aria-label="Open module menu" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}><Menu size={21} aria-hidden="true" /></button><div><strong>{current.label}</strong><span>{selectedRecord ? 'Record review · browser-local demo' : current.description}</span></div><div className="ops-topbar-actions"><span className="ops-demo-badge">{roleLabel} · Synthetic demo</span><button type="button" aria-label="Open prototype notifications" onClick={() => announce('No new prototype notifications.')}><Bell size={19} aria-hidden="true" /></button><span className="ops-user" aria-label={`Signed in as ${session.name}`}>{initials}</span></div></header>
        <main id="ops-main" tabIndex={-1}>
          <header className="ops-page-title"><div><h1>{current.label}</h1><p>{current.description}</p></div><span>{SCHOOL_PROFILE.academicYear}</span></header>
          <div className="ops-feedback" role={feedback?.error ? 'alert' : 'status'}>{feedback && <p data-error={feedback.error || undefined}>{feedback.text}</p>}</div>
          {selectedRecord
            ? <OperationDetail key={`${active}-${selectedRecord}`} moduleId={active} recordId={selectedRecord} state={operationsState} onBack={closeRecord} onSave={commit} />
            : <ModuleScreen active={active} announce={announce} openRecord={openRecord} state={operationsState} commit={commit} session={session} />}
          <footer className="ops-footer"><span>Northstar operations prototype · All records are fictional.</span><a href="/">School website</a></footer>
        </main>
      </div>
      <nav className="ops-mobile-nav" aria-label="Operations quick navigation" style={{ '--ops-mobile-count': quickModuleIds.length + 1 }}>{quickModuleIds.map(id => { const module = moduleMap.get(id); const Icon = module.icon; return <button key={id} type="button" aria-current={active === id ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={20} aria-hidden="true" />{module.short}</button>; })}<button type="button" aria-expanded={drawerOpen} onClick={() => setDrawerOpen(true)}><MoreHorizontal size={20} aria-hidden="true" />More</button></nav>
    </div>
  );
}
