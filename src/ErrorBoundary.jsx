import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import SchoolBrand from './SchoolBrand.jsx';

const ERROR_LOG_KEY = 'northstar-ui-errors-v1';

function rememberError(error, info) {
  try {
    const previous = JSON.parse(window.sessionStorage.getItem(ERROR_LOG_KEY) ?? '[]');
    const event = {
      at: new Date().toISOString(),
      path: window.location.pathname,
      message: error?.message ?? 'Unknown interface error',
      component: info?.componentStack?.split('\n').find(Boolean)?.trim() ?? 'Unknown component',
    };
    window.sessionStorage.setItem(ERROR_LOG_KEY, JSON.stringify([event, ...previous].slice(0, 10)));
  } catch {
    // Recovery UI must remain available even when browser storage is disabled.
  }
}

export default class ErrorBoundary extends React.Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    rememberError(error, info);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="app-error" role="alert">
        <SchoolBrand />
        <section>
          <AlertTriangle size={28} aria-hidden="true" />
          <h1>This page could not finish loading</h1>
          <p>Your saved browser data has not been cleared. Reload the page; if the problem continues, return to the school website.</p>
          <div><button type="button" onClick={() => window.location.reload()}><RefreshCw size={17} aria-hidden="true" /> Reload page</button><a href="/">School website</a></div>
        </section>
      </main>
    );
  }
}
