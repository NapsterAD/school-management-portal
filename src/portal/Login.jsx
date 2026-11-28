
import React, { useState } from 'react';
import {
  GraduationCap,
  School,
  UserRound,
  LockKeyhole,
  Mail,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';

export default function Login({ onLogin }) {
  const [role, setRole] = useState(
    new URLSearchParams(window.location.search).get('role') === 'teacher'
      ? 'teacher'
      : 'parent'
  );

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();

    const valid =
      role === 'parent'
        ? email === 'parent@northstar.edu' && password === 'parent123'
        : email === 'teacher@northstar.edu' && password === 'teacher123';

    if (!valid) {
      setError('Please use the demo credentials shown below.');
      return;
    }

    onLogin({
      role,
      email,
      name: role === 'parent' ? 'Ritika Kumar' : 'Arjun Mehta',
    });
  };

  return (
    <div className="login-wrap">
      <div className="login-visual">
        <div className="brand light">
          <div className="brand-icon">
            <School size={23} />
          </div>
          <div>
            <b>northstar</b>
            <small>INTERNATIONAL SCHOOL</small>
          </div>
        </div>

        <div className="visual-copy">
          <span className="eyebrow">LEARN · GROW · ACHIEVE</span>
          <h1>
            Every great
            <br />
            journey starts
            <br />
            with <em>learning.</em>
          </h1>
          <p>
            A connected school community, bringing students,
            parents and teachers together.
          </p>
        </div>

        <div className="visual-bottom">
          <span>✦ &nbsp; Inspiring excellence since 1998</span>
          <span>Patna, Bihar</span>
        </div>
      </div>

      <div className="login-panel">
        <div className="mobile-brand brand">
          <div className="brand-icon">
            <School size={21} />
          </div>
          <div>
            <b>northstar</b>
            <small>INTERNATIONAL SCHOOL</small>
          </div>
        </div>

        <div className="login-card">
          <span className="eyebrow">WELCOME BACK</span>
          <h2>Sign in to your portal</h2>
          <p className="muted">
            Choose your account type to continue.
          </p>

          <div className="role-switch">
            <button
              className={role === 'parent' ? 'active' : ''}
              onClick={() => {
                setRole('parent');
                setError('');
              }}
            >
              <UserRound size={17} /> Parent
            </button>

            <button
              className={role === 'teacher' ? 'active' : ''}
              onClick={() => {
                setRole('teacher');
                setError('');
              }}
            >
              <GraduationCap size={18} /> Teacher
            </button>
          </div>

          <form onSubmit={submit}>
            <label>Email address</label>

            <div className="input-wrap">
              <Mail size={17} />
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <label>Password</label>

            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {error && <div className="error">{error}</div>}

            <button className="primary full" type="submit">
              Sign in <ChevronRight size={17} />
            </button>
          </form>

          <div className="demo-box">
            <b>Demo access</b>

            <div>
              Email:{' '}
              {role === 'parent'
                ? 'parent@northstar.edu'
                : 'teacher@northstar.edu'}
            </div>

            <div>
              Password:{' '}
              {role === 'parent' ? 'parent123' : 'teacher123'}
            </div>

            <button
              onClick={() => {
                setEmail(
                  role === 'parent'
                    ? 'parent@northstar.edu'
                    : 'teacher@northstar.edu'
                );

                setPassword(
                  role === 'parent' ? 'parent123' : 'teacher123'
                );
              }}
            >
              Use demo credentials <ArrowUpRight size={13} />
            </button>
          </div>

          <p className="login-foot">
            © 2026 Northstar International School · Need help?
            Contact admin
          </p>
        </div>
      </div>
    </div>
  );
}
