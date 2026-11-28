import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CalendarCheck, Check, Eye, EyeOff, GraduationCap, Mail, Megaphone, Users } from 'lucide-react';
import SchoolBrand from '../SchoolBrand.jsx';
import { SCHOOL_EMAIL } from '../school.js';
import './portal-forms.css';

const accounts = {
  parent: {
    label: 'Parent',
    email: 'parent@northstar.edu',
    password: 'parent123',
    name: 'Ritika Kumar',
    Icon: Users,
  },
  teacher: {
    label: 'Teacher',
    email: 'teacher@northstar.edu',
    password: 'teacher123',
    name: 'Arjun Mehta',
    Icon: GraduationCap,
  },
};

export default function PortalLogin({ onLogin }) {
  const [role, setRole] = useState(() =>
    new URLSearchParams(window.location.search).get('role') === 'teacher' ? 'teacher' : 'parent',
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [error, setError] = useState('');
  const [demoFilled, setDemoFilled] = useState(false);
  const signIn = useRef(null);
  const account = accounts[role];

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
    if (email.trim().toLowerCase() !== account.email || password !== account.password) {
      setError(`Those details didn’t match the ${account.label.toLowerCase()} demo account. Use the demo credentials below and try again.`);
      return;
    }
    onLogin({ role, email: account.email, name: account.name });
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
        <section className="portal-login-preview" aria-labelledby="portal-preview-title">
          <span className="portal-login-preview-icon"><GraduationCap size={34} aria-hidden="true" /></span>
          <h2 id="portal-preview-title">Northstar school portal</h2>
          <ul>
            <li><CalendarCheck size={19} aria-hidden="true" /> Attendance and class records</li>
            <li><BookOpen size={19} aria-hidden="true" /> Homework and deadlines</li>
            <li><Megaphone size={19} aria-hidden="true" /> School announcements</li>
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

            <div className="portal-form-field">
              <label htmlFor="portal-email">Email address</label>
              <input
                autoComplete="username"
                id="portal-email"
                name="email"
                type="email"
                value={email}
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

            {error && <p className="portal-form-error" role="alert">{error}</p>}
            <button className="portal-form-button portal-form-primary" type="submit" ref={signIn}>
              Sign in as {account.label}
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </form>

          <div className="portal-demo">
            <strong>Try the {account.label.toLowerCase()} demo</strong>
            <p>Explore the portal with sample records.</p>
            <button className="portal-form-button portal-form-secondary" type="button" onClick={useDemoCredentials}>
              Use demo credentials
            </button>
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
