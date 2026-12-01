import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  Phone,
  School,
  Users,
} from 'lucide-react';
import DirectoryPage from './DirectoryPage.jsx';
import { STUDY_PLANNER } from './resources.js';
import {
  SCHOOL_EMAIL,
  SCHOOL_NAME,
  SCHOOL_PHONE,
  SCHOOL_PROFILE,
  schoolCalendar,
} from './school.js';
import './public-pages.css';

const gradeOptions = [
  'Grade I',
  'Grade II',
  'Grade III',
  'Grade IV',
  'Grade V',
  'Grade VI',
  'Grade VII',
  'Grade VIII',
  'Grade IX',
  'Grade X',
  'Grade XI',
  'Grade XII',
];

const curriculumStages = [
  {
    title: 'Primary school',
    grades: 'Grades I–V',
    description: 'A strong foundation in literacy, numeracy, inquiry, art, and physical education.',
    subjects: ['English', 'Mathematics', 'Environmental studies', 'Hindi', 'Arts', 'Physical education'],
    Icon: BookOpen,
  },
  {
    title: 'Middle and secondary school',
    grades: 'Grades VI–X',
    description: 'Subject depth, practical work, projects, and guided preparation for board assessments.',
    subjects: ['Languages', 'Mathematics', 'Science', 'Social science', 'Computer studies', 'Arts and sport'],
    Icon: School,
  },
  {
    title: 'Senior secondary',
    grades: 'Grades XI–XII',
    description: 'Pathway choices supported by subject guidance, mentoring, and preparation for future study.',
    subjects: ['Science', 'Commerce', 'Humanities', 'Languages', 'Electives', 'Career guidance'],
    Icon: GraduationCap,
  },
];

const dateFormatter = new Intl.DateTimeFormat('en-IN', {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function escapeCalendarText(value) {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

function nextCalendarDate(date) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  return next.toISOString().slice(0, 10).replaceAll('-', '');
}

function createCalendarDownload() {
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
  const events = schoolCalendar.flatMap((event, index) => [
    'BEGIN:VEVENT',
    `UID:${event.date}-${index}@northstar.edu`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${event.date.replaceAll('-', '')}`,
    `DTEND;VALUE=DATE:${nextCalendarDate(event.date)}`,
    `SUMMARY:${escapeCalendarText(event.title)}`,
    `DESCRIPTION:${escapeCalendarText(event.detail)}`,
    'END:VEVENT',
  ]);
  const calendar = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Northstar International School//Public Calendar//EN',
    'CALSCALE:GREGORIAN',
    ...events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
  return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(calendar);
}

function CalendarDownloadLink() {
  return (
    <a className="ui-button ui-outline" href={createCalendarDownload()} download="northstar-school-calendar.ics">
      <Download size={17} aria-hidden="true" /> Download calendar
    </a>
  );
}

export function AdmissionsPage() {
  const [status, setStatus] = useState('');

  function prepareEnquiry(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const parentName = String(form.get('parentName')).trim();
    const email = String(form.get('email')).trim();
    const phone = String(form.get('phone')).trim();
    const grade = String(form.get('grade'));
    const message = String(form.get('message')).trim();
    const subject = `Admissions enquiry · ${grade} · ${SCHOOL_PROFILE.academicYear}`;
    const body = [
      `Parent or guardian: ${parentName}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      `Entry grade: ${grade}`,
      '',
      message,
      '',
      'Sent from the Northstar admissions enquiry form.',
    ].filter(Boolean).join('\n');

    setStatus('Your email app should now open with a prepared enquiry. Review the message and press Send there.');
    window.location.href = `mailto:${SCHOOL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <DirectoryPage
      route="/admissions"
      id="admissions-page-heading"
      title={`Admissions ${SCHOOL_PROFILE.academicYear}`}
      description="See the entry grades, current status, steps, and what to prepare before contacting the admissions team."
      icon={ClipboardList}
    >
      <div className="directory-content public-page-content">
        <section className="public-panel public-status-panel" aria-labelledby="admissions-status-heading">
          <div>
            <span className="public-kicker"><CheckCircle2 size={16} aria-hidden="true" /> {SCHOOL_PROFILE.admissionsStatus}</span>
            <h2 id="admissions-status-heading">Start with the right entry details</h2>
            <p>Admissions for {SCHOOL_PROFILE.academicYear} are being prepared for {SCHOOL_PROFILE.grades}. Confirm age and grade eligibility with the school office before applying.</p>
          </div>
          <a className="ui-button ui-primary" href="#admissions-enquiry">Prepare an enquiry <ArrowRight size={17} aria-hidden="true" /></a>
        </section>

        <dl className="public-fact-grid" aria-label="Admissions at a glance">
          <div><dt>Academic year</dt><dd>{SCHOOL_PROFILE.academicYear}</dd></div>
          <div><dt>Entry grades</dt><dd>{SCHOOL_PROFILE.grades}</dd></div>
          <div><dt>Curriculum</dt><dd>{SCHOOL_PROFILE.board}</dd></div>
          <div><dt>Medium</dt><dd>{SCHOOL_PROFILE.medium}</dd></div>
        </dl>

        <div className="public-two-column">
          <section className="public-panel" aria-labelledby="admissions-process-heading">
            <span className="public-section-icon"><ClipboardList size={21} aria-hidden="true" /></span>
            <h2 id="admissions-process-heading">Admissions process</h2>
            <ol className="public-steps">
              <li><strong>Check the entry requirement</strong><span>Confirm the suitable grade and age band with the admissions office.</span></li>
              <li><strong>Visit or speak with the team</strong><span>Ask questions, request a campus visit, and review available places.</span></li>
              <li><strong>Submit the supplied form</strong><span>The office will provide the current form and the complete document checklist.</span></li>
              <li><strong>Receive the decision</strong><span>The admissions team will explain the next step and expected response date.</span></li>
            </ol>
          </section>

          <section className="public-panel public-panel-tinted" aria-labelledby="admissions-prepare-heading">
            <span className="public-section-icon"><FileText size={21} aria-hidden="true" /></span>
            <h2 id="admissions-prepare-heading">Bring these details</h2>
            <ul className="public-check-list">
              <li>Student’s full name and date of birth</li>
              <li>Current grade and previous school</li>
              <li>Parent or guardian contact details</li>
              <li>Questions about transport, fees, or support needs</li>
            </ul>
            <p className="public-small-note">Submit personal documents only through a verified school process. This website form prepares an email and does not collect files.</p>
          </section>
        </div>

        <section className="public-panel public-form-panel" id="admissions-enquiry" tabIndex={-1} aria-labelledby="admissions-enquiry-heading">
          <div>
            <span className="public-section-icon"><Mail size={21} aria-hidden="true" /></span>
            <h2 id="admissions-enquiry-heading">Prepare an admissions enquiry</h2>
            <p>Complete the short message below. Your email app will open with the details so you can review and send them.</p>
          </div>
          <form className="public-form" onSubmit={prepareEnquiry}>
            <div className="public-form-grid">
              <label className="public-field">
                <span>Parent or guardian name</span>
                <input name="parentName" autoComplete="name" required />
              </label>
              <label className="public-field">
                <span>Email address</span>
                <input name="email" type="email" autoComplete="email" required />
              </label>
              <label className="public-field">
                <span>Phone number <small>Optional</small></span>
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label className="public-field">
                <span>Entry grade</span>
                <select name="grade" defaultValue="" required>
                  <option value="" disabled>Select a grade</option>
                  {gradeOptions.map(grade => <option key={grade}>{grade}</option>)}
                </select>
              </label>
              <label className="public-field public-field-wide">
                <span>Your question</span>
                <textarea name="message" rows="5" required placeholder="For example, ask about Grade VI places, a campus visit, or the document checklist." />
              </label>
            </div>
            <div className="public-form-actions">
              <button className="ui-button ui-primary" type="submit">Prepare email enquiry <ArrowRight size={17} aria-hidden="true" /></button>
              <a href={`mailto:${SCHOOL_EMAIL}`}>Email the office directly</a>
            </div>
            <p className="public-small-note">Nothing is sent by this website. Review the draft in your email app before sending it.</p>
            <p className="public-form-status" role="status" aria-live="polite">{status}</p>
          </form>
        </section>
      </div>
    </DirectoryPage>
  );
}

export function CalendarPage() {
  return (
    <DirectoryPage
      route="/calendar"
      id="calendar-page-heading"
      title="School calendar"
      description="Find term dates, meetings, admissions events, and updates for families."
      icon={CalendarDays}
    >
      <div className="directory-content public-page-content">
        <section className="public-panel public-status-panel" aria-labelledby="calendar-summary-heading">
          <div>
            <span className="public-kicker"><CalendarDays size={16} aria-hidden="true" /> {schoolCalendar.length} upcoming dates</span>
            <h2 id="calendar-summary-heading">Plan around the school term</h2>
            <p>Dates below are sample demo content. Confirm them with the school office before making travel or attendance decisions.</p>
          </div>
          <CalendarDownloadLink />
        </section>

        <section className="public-panel" aria-labelledby="calendar-list-heading">
          <div className="public-section-heading-row">
            <div>
              <h2 id="calendar-list-heading">What is coming up</h2>
              <p>Term dates and events are listed in chronological order.</p>
            </div>
          </div>
          <ol className="public-calendar-list">
            {schoolCalendar.map(event => (
              <li className="public-calendar-row" key={event.date + event.title}>
                <time dateTime={event.date}>{dateFormatter.format(new Date(`${event.date}T00:00:00Z`))}</time>
                <div>
                  <span className="public-tag">{event.type}</span>
                  <h3>{event.title}</h3>
                  <p>{event.detail}</p>
                  <div className="public-event-meta">
                    <span><Users size={15} aria-hidden="true" /> {event.audience}</span>
                    {event.time && <span><Clock3 size={15} aria-hidden="true" /> {event.time}</span>}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="public-callout" aria-labelledby="calendar-help-heading">
          <Info size={25} aria-hidden="true" />
          <div>
            <h2 id="calendar-help-heading">Need to check a date?</h2>
            <p>The school office can confirm changes to the term plan and office opening hours.</p>
          </div>
          <a className="ui-button ui-outline" href={`mailto:${SCHOOL_EMAIL}?subject=School%20calendar%20question`}>Ask the office</a>
        </section>
      </div>
    </DirectoryPage>
  );
}

export function CurriculumPage() {
  return (
    <DirectoryPage
      route="/curriculum"
      id="curriculum-page-heading"
      title="Curriculum"
      description="See how learning develops from primary school through senior secondary."
      icon={GraduationCap}
    >
      <div className="directory-content public-page-content">
        <section className="public-panel public-status-panel" aria-labelledby="curriculum-overview-heading">
          <div>
            <span className="public-kicker"><GraduationCap size={16} aria-hidden="true" /> {SCHOOL_PROFILE.board} · {SCHOOL_PROFILE.grades}</span>
            <h2 id="curriculum-overview-heading">A clear path through each stage</h2>
            <p>The school website explains the broad learning pathway. Subject choices, assessment patterns, and support plans are confirmed by the academic office.</p>
          </div>
          <a className="ui-button ui-outline" href={`mailto:${SCHOOL_EMAIL}?subject=Curriculum%20question`}>Ask an academic question</a>
        </section>

        <div className="public-stage-grid">
          {curriculumStages.map(({ title, grades, description, subjects, Icon }) => (
            <section className="public-panel public-stage-card" key={title}>
              <span className="public-section-icon"><Icon size={22} aria-hidden="true" /></span>
              <span className="public-tag">{grades}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              <h3>Core learning areas</h3>
              <ul className="public-pill-list">
                {subjects.map(subject => <li key={subject}>{subject}</li>)}
              </ul>
            </section>
          ))}
        </div>

        <section className="public-callout" aria-labelledby="curriculum-resources-heading">
          <BookOpen size={25} aria-hidden="true" />
          <div>
            <h2 id="curriculum-resources-heading">Continue learning at home</h2>
            <p>Use the weekly planner and learning links to help students organise assignments and revision.</p>
          </div>
          <a className="ui-button ui-outline" href="/student-corner">Open student resources <ArrowRight size={17} aria-hidden="true" /></a>
        </section>
      </div>
    </DirectoryPage>
  );
}

export function ContactPage() {
  const contactActions = [
    {
      title: 'Call the school office',
      detail: SCHOOL_PHONE,
      href: SCHOOL_PROFILE.phoneHref,
      label: 'Call now',
      Icon: Phone,
    },
    {
      title: 'Email the office',
      detail: SCHOOL_EMAIL,
      href: `mailto:${SCHOOL_EMAIL}`,
      label: 'Write an email',
      Icon: Mail,
    },
    {
      title: 'Get directions',
      detail: SCHOOL_PROFILE.address,
      href: SCHOOL_PROFILE.directionsHref,
      label: 'Open directions',
      Icon: MapPin,
      external: true,
    },
  ];

  return (
    <DirectoryPage
      route="/contact"
      id="contact-page-heading"
      title="Contact the school"
      description="Reach the right team for admissions, attendance, fees, portal help, or a campus visit."
      icon={Phone}
    >
      <div className="directory-content public-page-content">
        <section className="public-identity-card" aria-labelledby="school-location-heading">
          <div>
            <span className="public-kicker"><MapPin size={16} aria-hidden="true" /> {SCHOOL_PROFILE.address}</span>
            <h2 id="school-location-heading">{SCHOOL_NAME}</h2>
            <p>Telephone and address details are demo content. Replace them with verified school information before publishing.</p>
          </div>
          <div className="public-hours">
            <Clock3 size={22} aria-hidden="true" />
            <div><strong>Office hours</strong><span>{SCHOOL_PROFILE.officeHours}</span></div>
          </div>
        </section>

        <div className="public-contact-grid">
          {contactActions.map(({ title, detail, href, label, Icon, external }) => (
            <section className="public-panel public-contact-card" key={title}>
              <span className="public-section-icon"><Icon size={22} aria-hidden="true" /></span>
              <h2>{title}</h2>
              <p>{detail}</p>
              <a className="directory-action" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
                {label}{external ? ' ↗' : ''}
              </a>
            </section>
          ))}
        </div>

        <section className="public-panel" aria-labelledby="contact-help-heading">
          <h2 id="contact-help-heading">Include these details in your message</h2>
          <div className="public-two-column public-contact-tips">
            <ul className="public-check-list">
              <li>Your name and relationship to the student</li>
              <li>The student’s class and student ID when relevant</li>
              <li>A short description of what you need help with</li>
            </ul>
            <ul className="public-check-list">
              <li>Your preferred reply email or phone number</li>
              <li>The current page or portal area with the issue</li>
              <li>Screenshots with personal information removed</li>
            </ul>
          </div>
          <p className="public-small-note">Share only the information needed. Use a verified school channel for sensitive documents.</p>
        </section>
      </div>
    </DirectoryPage>
  );
}

export function SchoolInformationPage() {
  return (
    <DirectoryPage
      route="/school-information"
      id="information-page-heading"
      title="Public school information"
      description="Find the curriculum overview, calendar, student planner, and the current status of school documents."
      icon={Info}
    >
      <div className="directory-content public-page-content">
        <section className="public-panel public-status-panel" aria-labelledby="information-status-heading">
          <div>
            <span className="public-kicker"><Info size={16} aria-hidden="true" /> Demo information register</span>
            <h2 id="information-status-heading">School-approved documents are pending</h2>
            <p>Northstar is a fictional demo school. Official policies, affiliation details, and mandatory disclosures must be supplied by the school before production launch.</p>
          </div>
          <a className="ui-button ui-primary" href={`mailto:${SCHOOL_EMAIL}?subject=School%20information%20question`}>Ask for a document</a>
        </section>

        <section className="public-panel" aria-labelledby="documents-available-heading">
          <h2 id="documents-available-heading">Information available now</h2>
          <ul className="public-document-list">
            <li>
              <span className="public-section-icon"><CalendarDays size={21} aria-hidden="true" /></span>
              <div><strong>School calendar</strong><span>Term dates and upcoming events in an importable calendar file.</span></div>
              <CalendarDownloadLink />
            </li>
            <li>
              <span className="public-section-icon"><GraduationCap size={21} aria-hidden="true" /></span>
              <div><strong>Curriculum overview</strong><span>Learning areas for primary, secondary, and senior secondary stages.</span></div>
              <a className="directory-action" href="/curriculum">Open curriculum</a>
            </li>
            <li>
              <span className="public-section-icon"><FileText size={21} aria-hidden="true" /></span>
              <div><strong>Weekly study planner</strong><span>A printable text template for planning assignments and revision.</span></div>
              <a className="directory-action" href={STUDY_PLANNER.href} download={STUDY_PLANNER.download}>Download planner</a>
            </li>
          </ul>
        </section>

        <section className="public-panel" aria-labelledby="documents-pending-heading">
          <h2 id="documents-pending-heading">Documents required before launch</h2>
          <div className="public-document-status">
            <div><strong>Affiliation and registration</strong><span>Status: awaiting verified school source</span></div>
            <span className="public-state public-state-pending">Pending</span>
          </div>
          <div className="public-document-status">
            <div><strong>Admissions policy</strong><span>Status: awaiting verified school source</span></div>
            <span className="public-state public-state-pending">Pending</span>
          </div>
          <div className="public-document-status">
            <div><strong>Safety and child protection documents</strong><span>Status: awaiting verified school source</span></div>
            <span className="public-state public-state-pending">Pending</span>
          </div>
          <div className="public-document-status">
            <div><strong>Fee policy and approved fee schedule</strong><span>Status: awaiting verified school source</span></div>
            <span className="public-state public-state-pending">Pending</span>
          </div>
        </section>
      </div>
    </DirectoryPage>
  );
}
