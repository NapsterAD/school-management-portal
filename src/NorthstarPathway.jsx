import React from 'react';
import { BookOpen, CalendarDays, School, Users } from 'lucide-react';

export default function NorthstarPathway() {
  return (
    <div className="northstar-pathway" aria-hidden="true">
      <svg className="northstar-pathway-route" viewBox="0 0 640 320" focusable="false">
        <path d="M76 238 C 162 238, 176 92, 318 92 S 452 238, 564 238" />
        <circle cx="76" cy="238" r="7" />
        <circle cx="318" cy="92" r="7" />
        <circle cx="564" cy="238" r="7" />
      </svg>
      <span className="northstar-pathway-node pathway-learning"><BookOpen size={27} /></span>
      <span className="northstar-pathway-node pathway-community"><Users size={27} /></span>
      <span className="northstar-pathway-node pathway-calendar"><CalendarDays size={27} /></span>
      <span className="northstar-pathway-label pathway-learning-label">Classroom learning</span>
      <span className="northstar-pathway-label pathway-community-label">School community</span>
      <span className="northstar-pathway-label pathway-calendar-label">Activities and dates</span>
      <span className="northstar-pathway-school"><School size={24} /><strong>Northstar</strong></span>
    </div>
  );
}
