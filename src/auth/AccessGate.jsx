import React from 'react';
import { ArrowRight, LockKeyhole } from 'lucide-react';
import SchoolBrand from '../SchoolBrand.jsx';
import './access-gate.css';

export default function AccessGate({ title = 'Sign in required', message, href = '/portal?role=staff', action = 'Open staff sign in' }) {
  return (
    <main className="access-gate">
      <SchoolBrand />
      <section aria-labelledby="access-gate-title">
        <span aria-hidden="true"><LockKeyhole size={26} /></span>
        <h1 id="access-gate-title">{title}</h1>
        <p>{message}</p>
        <a href={href}>{action} <ArrowRight size={17} aria-hidden="true" /></a>
      </section>
      <small>Northstar demo · No real school records are used.</small>
    </main>
  );
}
