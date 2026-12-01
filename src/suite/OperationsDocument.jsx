import React from 'react';
import {
  ArrowLeft, BadgeCheck, BriefcaseBusiness, Car, Clock3, Download, LockKeyhole,
  MapPin, Printer, School, ShieldCheck, UserRound,
} from 'lucide-react';

import { SCHOOL_EMAIL, SCHOOL_NAME, SCHOOL_PHONE, SCHOOL_PROFILE } from '../school.js';
import visitorPortrait from '../assets/fictional-visitor-rajesh-sharma.jpg';
import studentPortrait from '../assets/fictional-student-priya-singh.jpg';
import AccessGate from '../auth/AccessGate.jsx';
import { accessRoleForSession, canAccessDocument, readDemoSession } from '../auth/demoAuth.js';
import './operations-suite.css';

const documentTypes = {
  'salary-format': { label: 'Salary slip format', kind: 'salary', period: 'Blank template · March 2027' },
  payslip: { label: 'Official salary slip', kind: 'salary', period: 'March 2027 · Demo record' },
  'student-gate-pass': { label: 'Student gate pass', kind: 'student-pass', period: '28 March 2027 · Demo record' },
  'visitor-pass': { label: 'Visitor gate pass', kind: 'visitor-pass', period: '28 March 2027 · Demo record' },
};

const earnings = [
  ['Basic pay', 'Level 11 entry base · Index 04', 67700],
  ['Dearness allowance', '50% of basic pay · sample index', 33850],
  ['House rent allowance', 'Patna Class-Y urban fixture', 12186],
  ['Academic & research allowance', 'Mathematics lab and research', 4500],
  ['Board evaluation honorarium', 'Synthetic assessment fixture', 4000],
  ['Special HOD allowance', 'Senior wing duties', 3000],
];

const deductions = [
  ['Employees provident fund', '12% sample contribution', 8124],
  ['Tax deducted at source', 'Illustrative tax calculation', 25436],
  ['Professional tax', 'Sample state deduction', 250],
  ['Faculty welfare fund', 'Synthetic staff benefit', 200],
  ['Group health insurance', 'Illustrative premium', 500],
  ['Other deduction', 'No deduction applied', 0],
];

function currency(value, template) {
  if (template) return '₹ —';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(value);
}

function DetailRows({ rows, template = false }) {
  return <dl className="print-detail-rows">{rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{template ? '—' : value}</dd></div>)}</dl>;
}

function LedgerColumn({ title, rows, totalLabel, total, template, deductions: isDeductions = false }) {
  return (
    <section className="salary-ledger-column" aria-labelledby={`${isDeductions ? 'deductions' : 'earnings'}-title`}>
      <header><h3 id={`${isDeductions ? 'deductions' : 'earnings'}-title`}>{title}</h3><span>Amount (INR)</span></header>
      <dl>{rows.map(([label, detail, amount]) => <div key={label}><dt><strong>{label}</strong><small>{detail}</small></dt><dd data-negative={isDeductions && amount > 0 || undefined}>{currency(amount, template)}</dd></div>)}</dl>
      <p><strong>{totalLabel}</strong><strong data-negative={isDeductions || undefined}>{currency(total, template)}</strong></p>
    </section>
  );
}

function DemoQr({ label = 'Demo scan token' }) {
  const active = new Set([0, 1, 2, 4, 5, 6, 7, 9, 13, 14, 16, 18, 20, 21, 22, 23, 24, 26, 27, 28, 30, 32, 34, 36, 38, 40, 42, 43, 44, 46, 48]);
  return <div className="document-qr" role="img" aria-label={label}>{Array.from({ length: 49 }, (_, index) => <i key={index} data-on={active.has(index) || undefined} />)}</div>;
}

function SalarySlip({ template }) {
  const profileRows = [
    ['Employee name', 'Mrs. Radhika Sengupta'], ['Faculty ID', 'NST-FAC-104'], ['Designation', 'PGT Mathematics & HOD'],
    ['Wing / department', 'Senior wing · Grades XI–XII'], ['Date of joining', '12 June 2018 · Sample tenure'],
    ['Bank name', 'HDFC Bank · fictional branch'], ['Bank reference', '•••• •••• 8812 · HDFC0001290'],
  ];
  const statutoryRows = [
    ['Tax reference', 'ABCPS••••K'], ['PF member ID', 'BR/PAT/0034291/000/104'], ['Pay commission', '7th CPC Level 11 · sample'],
    ['Calendar / working days', '31 days / 28 days'], ['Paid / leave days', '28 days / 3 days'], ['Loss of pay', '0.00 days'],
  ];
  return (
    <article className="ops-document-sheet salary-document" aria-labelledby="document-title">
      <div className="document-watermark" aria-hidden="true"><School size={180} /><span>DEMO</span></div>
      <div className="salary-reference-line"><span>Northstar fictional payroll fixture · UI evaluation only</span><span>Doc ref: NST/PAY/2027/03-104 · Rev 1</span></div>
      <header className="institution-document-head">
        <span className="institution-mark"><School size={31} aria-hidden="true" /></span>
        <div><h1 id="document-title">{SCHOOL_NAME.toUpperCase()}</h1><p>Senior secondary co-educational demo · School code NS-65421</p><small>{SCHOOL_PROFILE.address} · {SCHOOL_PHONE}</small></div>
        <div className="document-period"><span>{template ? 'Blank salary template' : 'Demo salary certificate'}</span><strong>March 2027</strong><small>{template ? 'Complete before review' : 'Sample disbursal · 31 Mar 2027'}</small></div>
      </header>
      <section className="salary-statement-title"><h2>Confidential institutional payslip & remuneration statement</h2><p>Synthetic payroll values for interface and print-layout evaluation; not an issued financial record.</p></section>
      <div className="salary-profile-grid">
        <section><h3>Faculty profile & appointment</h3><DetailRows rows={profileRows} template={template} /></section>
        <section><h3>Statutory credentials & attendance</h3><DetailRows rows={statutoryRows} template={template} /></section>
      </div>
      <div className="salary-ledger-grid">
        <LedgerColumn title="Earnings & allowances" rows={earnings} totalLabel="Gross total earnings (A)" total={125236} template={template} />
        <LedgerColumn title="Statutory deductions & recoveries" rows={deductions} totalLabel="Total deductions (B)" total={34510} template={template} deductions />
      </div>
      <section className="salary-net-band">
        <div><span>Net sample take-home pay (A − B)</span><strong>{currency(90726, template)}</strong><small>{template ? 'Amount in words' : 'Rupees ninety thousand seven hundred and twenty-six only'}</small></div>
        <dl><div><dt>Settlement reference</dt><dd>{template ? '—' : 'NEFT-DEMO-7829141'}</dd></div><div><dt>Credit date</dt><dd>{template ? '—' : '31 March 2027'}</dd></div><div><dt>Status</dt><dd>{template ? 'Pending completion' : 'Synthetic demo only'}</dd></div></dl>
      </section>
      <dl className="salary-year-grid">
        <div><dt>Cumulative YTD gross</dt><dd>{currency(1480500, template)}</dd><small>12 sample salary cycles</small></div>
        <div><dt>Total EPF fixture</dt><dd>{currency(97488, template)}</dd><small>Illustrative employer contribution</small></div>
        <div><dt>Total TDS fixture</dt><dd>{currency(298000, template)}</dd><small>Not a tax certificate</small></div>
      </dl>
      <footer className="salary-verification">
        <div><span className="signature-script">K. P. Verma</span><strong>Prepared by accounts</strong><small>Fictional signatory</small></div>
        <div className="salary-qr"><DemoQr label="Synthetic payroll verification token" /><strong>Demo document token</strong><small>NST-2027-03-FAC104</small></div>
        <div><span className="signature-script">M. Rao</span><strong>Reviewed by administration</strong><small>Fictional signatory</small></div>
        <p><LockKeyhole size={14} aria-hidden="true" /> This browser-generated prototype is not digitally signed, verified, paid, or valid for payroll, tax, employment, or banking use.</p>
      </footer>
    </article>
  );
}

function SecurityPanel({ icon: Icon, title, children }) {
  return <section className="pass-security-panel"><header><h3>{title}</h3><Icon size={17} aria-hidden="true" /></header>{children}</section>;
}

function GatePass({ visitor }) {
  const holder = visitor ? {
    name: 'Mr. Rajesh Sharma', relation: 'Father and authorised guardian of Aarav Sharma · Class IX-B', pass: 'GP-2027-0842', type: 'Type-V · Parent / guest', portrait: visitorPortrait,
    purpose: 'Academic fee reconciliation and transport-route discussion', contact: '+91 98350 44921', host: 'Mr. K. P. Verma · Accounts office', target: 'Administration block · Room 104', expiry: '11:45 AM', vehicle: 'BR-01-AX-9921', baggage: '1 screened briefcase',
  } : {
    name: 'Priya Singh', relation: 'Student · Class IX-B · Roll 14', pass: 'EP-2027-9104', type: 'Early-pickup pass', portrait: studentPortrait,
    purpose: 'Approved early pickup · Orthopedic appointment', contact: 'Guardian fixture · +91 94318 20119', host: 'Class teacher and security desk', target: 'Main gate · Guardian pickup', expiry: '12:30 PM', vehicle: 'Guardian vehicle · not recorded', baggage: 'School bag checked',
  };
  return (
    <article className="ops-document-sheet gate-pass-document" aria-labelledby="document-title">
      <header className="gate-pass-status">
        <div><ShieldCheck size={25} aria-hidden="true" /><span><h1 id="document-title">Pass #{holder.pass}</h1><p>Sample identity fixture · not biometrically verified</p></span></div>
        <dl><div><dt>Issued</dt><dd>28 Mar 2027 · 10:15 AM</dd></div><div><dt>Active window</dt><dd>90 minutes</dd></div></dl>
      </header>
      <section className="gate-institution-band">
        <span className="institution-mark"><School size={30} aria-hidden="true" /></span>
        <div><h2>{SCHOOL_NAME.toUpperCase()}</h2><p>Campus security bureau · synthetic safeguarding workflow</p><small>{SCHOOL_PROFILE.address} · Security desk {SCHOOL_PHONE}</small></div>
        <div><span>Gate pass type</span><strong>{holder.type}</strong></div>
        <p>Demo protocol record · no real access authorisation</p><p>UID: NST-DEMO-{holder.pass}</p>
      </section>
      <section className="pass-holder-card">
        <figure><img src={holder.portrait} alt={`Fictional portrait of ${holder.name}`} /><figcaption>Fictional identity</figcaption></figure>
        <div>
          <header><span>Bearer / holder identity</span><small>Government ID not connected</small></header>
          <h2>{holder.name}</h2><p><UserRound size={17} aria-hidden="true" /> {holder.relation}</p>
          <dl><div><dt>Registered contact</dt><dd>{holder.contact}</dd></div><div><dt>Credential reference</dt><dd>DEMO-XXXX-8921</dd></div><div><dt>Designated host</dt><dd>{holder.host}</dd></div><div><dt>Target location</dt><dd>{holder.target}</dd></div></dl>
          <div className="pass-purpose"><span>Declared official purpose</span><strong>{holder.purpose}</strong></div>
        </div>
      </section>
      <div className="pass-security-grid">
        <SecurityPanel icon={Clock3} title="Temporal bounds"><dl><div><dt>Check-in time</dt><dd>10:15 AM</dd></div><div><dt>Valid expiry</dt><dd data-alert="true">{holder.expiry}</dd></div><div><dt>Permitted slot</dt><dd>90 minutes max</dd></div></dl><p>Gate officer: R. N. Tiwari · Demo desk</p></SecurityPanel>
        <SecurityPanel icon={MapPin} title="Geofence permissions"><ul><li data-allowed="true">Visitor reception</li><li data-allowed="true">Administration block</li><li>Academic classrooms prohibited</li><li>Boarding and laboratories prohibited</li></ul><p>Escort policy: reception and administration only</p></SecurityPanel>
        <SecurityPanel icon={BriefcaseBusiness} title="Assets & baggage log"><dl><div><dt>Registered vehicle</dt><dd>{holder.vehicle}</dd></div><div><dt>Screened baggage</dt><dd>{holder.baggage}</dd></div><div><dt>Inspection</dt><dd>Sample record · not scanned</dd></div></dl><p><Car size={14} aria-hidden="true" /> Security fixture only</p></SecurityPanel>
      </div>
      <section className="pass-token-row">
        <div><DemoQr /><small>Scan at demo turnstile</small></div>
        <div className="pass-barcode"><span>Optical security string</span><i aria-hidden="true" /><strong>*{holder.pass.replaceAll('-', '')}-NST-SEC*</strong><small>Not a scannable access credential</small></div>
        <div className="pass-signatures"><span>R. N. Tiwari<strong>Issuing guard</strong></span><span>K. P. Verma<strong>Host office</strong></span></div>
      </section>
      <section className="pass-undertaking"><h3><BadgeCheck size={17} aria-hidden="true" /> Northstar safeguarding workflow · prototype undertaking</h3><ol><li>Display the pass while inside the fictional campus workflow.</li><li>Stay within the permitted demo zones shown above.</li><li>Do not use this sample as identity, access, pickup, or legal authorisation.</li><li>Return the printed stub during the interface test.</li></ol></section>
      <footer className="pass-return-stub"><span>Security return stub · detach in the demo workflow</span><strong>Ref: {holder.pass}-01</strong></footer>
    </article>
  );
}

export default function OperationsDocument() {
  const params = new URLSearchParams(window.location.search);
  const type = documentTypes[params.get('type')] ? params.get('type') : 'payslip';
  const document = documentTypes[type];
  const session = readDemoSession();
  const accessRole = accessRoleForSession(session);
  if (!session || !canAccessDocument(session, type)) {
    return <AccessGate title="Document access restricted" message="This demo document is limited to the relevant HR, security, or administrator workspace. Sign in with an authorised staff role to continue." />;
  }
  const returnModule = accessRole === 'hr' ? 'hr' : accessRole === 'security' ? 'security' : 'documents';
  return (
    <div className="ops-document-page">
      <header className="ops-document-toolbar">
        <a href={`/operations?role=${accessRole}&module=${returnModule}`}><ArrowLeft size={18} aria-hidden="true" /> Back to workspace</a>
        <div><strong>{document.label}</strong><span>{document.period}</span></div>
        <div className="ops-document-actions"><button type="button" onClick={() => window.print()}><Printer size={17} aria-hidden="true" /> Print</button><button type="button" onClick={() => window.print()}><Download size={17} aria-hidden="true" /> Save PDF</button></div>
      </header>
      <main>{document.kind === 'salary' ? <SalarySlip template={type === 'salary-format'} /> : <GatePass visitor={document.kind === 'visitor-pass'} />}</main>
      <p className="ops-document-contact">Synthetic prototype · Questions: <a href={`mailto:${SCHOOL_EMAIL}`}>{SCHOOL_EMAIL}</a> · {SCHOOL_PHONE}</p>
    </div>
  );
}
