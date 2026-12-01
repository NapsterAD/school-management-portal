import React, { useRef, useState } from 'react';
import {
  ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, CalendarCheck, Check, ClipboardList,
  Eye, EyeOff, GraduationCap, Mail, Megaphone, ShieldCheck, Users,
} from 'lucide-react';
import SchoolBrand from '../SchoolBrand.jsx';
import { SCHOOL_EMAIL } from '../school.js';
import campusImage from '../assets/northstar-campus-photo.webp';
import { credentialsMatch, getDemoAccount, STAFF_ROLES } from '../auth/demoAuth.js';
import './portal-forms.css';

const accounts = {
  parent: {
    label: 'Parent',
    Icon: Users,
    features: [
      [CalendarCheck, 'Attendance and linked-student records'],
      [BookOpen, 'Homework and upcoming deadlines'],
      [Megaphone, 'School notices and announcements'],
    ],
  },
  teacher: {
    label: 'Teacher',
    Icon: GraduationCap,
    features: [
      [CalendarCheck, 'Attendance and class records'],
      [BookOpen, 'Homework and academic tools'],
      [Megaphone, 'Class announcements'],
    ],
  },
  staff: {
    label: 'Staff',
    Icon: BriefcaseBusiness,
    features: [
      [ClipboardList, 'Admissions and operational queues'],
      [GraduationCap, 'Learning and examination workflows'],
      [ShieldCheck, 'Role-based school administration'],
    ],
  },
};

export default function PortalLogin({ onLogin }) {
  const [role, setRole] = useState(() => {
    const requestedRole = new URLSearchParams(window.location.search).get('role');
    return accounts[requestedRole] ? requestedRole : 'parent';
  });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState('');
  const [demoFilled, setDemoFilled] = useState(false);
  const [staffRole, setStaffRole] = useState('admin');
  const signIn = useRef(null);
  const account = { ...accounts[role], ...getDemoAccount(role, staffRole) };

  function chooseRole(value) {
    setRole(value);
    setEmail('');
    setPassword('');
    setPasswordVisible(false);
    setError('');
    setDemoFilled(false);
  }

  function useDemoCredentials() {
    setEmail(account.email);
    setPassword(account.password);
    setError('');
    setDemoFilled(true);
    signIn.current?.focus();
  }

  function submit(event) {
    event.preventDefault();
    if (!credentialsMatch(role, staffRole, email, password)) {
      setError(`Those details didn’t match the ${account.label.toLowerCase()} demo account. Use the demo credentials below and try again.`);
      return;
    }
    const started = onLogin({ role, staffRole: account.staffRole, roleLabel: account.roleLabel, email: account.email, name: account.name });
    if (started === false) setError('The browser could not start this demo session. Check storage permissions and try again.');
  }

  return (
    <main className="portal-login">
      <header className="portal-login-brand">
        <SchoolBrand />
        <a className="ui-button ui-outline portal-login-back" href="/">
          <ArrowLeft size={17} aria-hidden="true" /> Back to school website
        </a>
      </header>

      <div className="portal-login-layout">
        <section className="portal-login-preview" aria-label="Portal features">
          <img src={campusImage} width="1440" height="810" alt="" />
          <ul>
            {account.features.map(([Icon, label]) => (
              <li key={label}><Icon size={19} aria-hidden="true" /> {label}</li>
            ))}
          </ul>
        </section>
        <section className="portal-login-card" aria-labelledby="portal-login-heading">
          <h1 id="portal-login-heading">Sign in to the school portal</h1>
          <p>Choose your account type to continue.</p>

          <form className="portal-form" onSubmit={submit}>
            <fieldset className="portal-role-fieldset">
              <legend>Account type</legend>
              <div className="portal-roles">
                {Object.entries(accounts).map(([value, { label, Icon }]) => (
                  <label className="portal-role" key={value}>
                    <input
                      type="radio"
                      name="portal-role"
                      value={value}
                      checked={role === value}
                      onChange={() => chooseRole(value)}
                    />
                    <span>
                      <Icon size={19} aria-hidden="true" />
                      {label}
                      {role === value && <Check className="portal-role-check" size={16} aria-hidden="true" />}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>

            {role === 'staff' && (
              <div className="portal-form-field">
                <label htmlFor="portal-staff-role">Staff workspace</label>
                <select
                  id="portal-staff-role"
                  value={staffRole}
                  onChange={event => {
                    setStaffRole(event.target.value);
                    setEmail('');
                    setPassword('');
                    setError('');
                    setDemoFilled(false);
                  }}
                >
                  {STAFF_ROLES.map(option => <option key={option.id} value={option.id}>{option.label}</option>)}
                </select>
              </div>
            )}

            <div className="portal-form-field">
              <label htmlFor="portal-email">Email address</label>
              <input
                autoComplete="username"
                id="portal-email"
                name="email"
                type="email"
                value={email}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? 'portal-sign-in-error' : undefined}
                onChange={event => {
                  setEmail(event.target.value);
                  setError('');
                  setDemoFilled(false);
                }}
                required
              />
            </div>
            <div className="portal-form-field">
              <label htmlFor="portal-password">Password</label>
              <div className="portal-password-control">
                <input
                  autoComplete="current-password"
                  id="portal-password"
                  name="password"
                  type={passwordVisible ? 'text' : 'password'}
                  value={password}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? 'portal-sign-in-error' : undefined}
                  onChange={event => {
                    setPassword(event.target.value);
                    setError('');
                    setDemoFilled(false);
                  }}
                  required
                />
                <button
                  type="button"
                  aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                  onClick={() => setPasswordVisible(visible => !visible)}
                >
                  {passwordVisible ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            {error && <p id="portal-sign-in-error" className="portal-form-error" role="alert">{error}</p>}
            <button className="portal-form-button portal-form-primary" type="submit" ref={signIn}>
              Sign in as {account.label}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <div className="portal-demo">
            <div><strong>Try the {account.label.toLowerCase()} demo</strong><p>Explore the {role === 'staff' ? 'operations workspace' : 'portal'} with sample records.</p></div>
            <button className="portal-form-button portal-form-secondary" type="button" onClick={useDemoCredentials}>Use demo credentials</button>
            <p className="portal-demo-feedback" role="status">
              {demoFilled ? 'Demo credentials filled. Select Sign in to continue.' : ''}
            </p>
          </div>

          <a className="portal-login-help" href={`mailto:${SCHOOL_EMAIL}`}>
            <Mail size={17} aria-hidden="true" /> Contact the school office
          </a>
        </section>
      </div>
    </main>
  );
}
