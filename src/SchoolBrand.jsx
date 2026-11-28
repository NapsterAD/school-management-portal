import React from 'react';
import { GraduationCap } from 'lucide-react';
import { SCHOOL_NAME } from './school.js';

export default function SchoolBrand() {
  return (
    <a className="school-brand" href="/" aria-label={SCHOOL_NAME + ' home'}>
      <span className="school-brand-icon"><GraduationCap size={23} aria-hidden="true" /></span>
      <span className="school-brand-copy"><strong>Northstar</strong><small>International School</small></span>
    </a>
  );
}
