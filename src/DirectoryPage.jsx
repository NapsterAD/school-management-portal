import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { PublicFooter, PublicHeader } from './Home.jsx';
import './corners.css';

export default function DirectoryPage({ route, id, title, description, icon: Icon, children }) {
  return (
    <div className="school-site directory-page">
      <PublicHeader route={route} />
      <main id="main-content" tabIndex={-1}>
        <section className="directory-hero" aria-labelledby={id}>
          <div className="site-section-inner directory-hero-inner">
            <div className="directory-intro">
              <a className="directory-back" href="/"><ArrowLeft size={16} aria-hidden="true" /> School homepage</a>
              <h1 id={id}>{title}</h1>
              <p>{description}</p>
            </div>
            <div className="directory-hero-art" aria-hidden="true"><Icon size={52} strokeWidth={1.55} /></div>
          </div>
        </section>
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
