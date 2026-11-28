import { useEffect, useLayoutEffect } from 'react';

export function useScrollInsets(headerRef, footerRef, enabled = true, compact = false) {
  useLayoutEffect(() => {
    if (!enabled || !headerRef.current) return;

    const root = document.documentElement;
    const header = headerRef.current;
    const footer = compact ? footerRef?.current : null;

    function update() {
      root.style.setProperty('--scroll-header-height', `${header.getBoundingClientRect().height}px`);
      root.style.setProperty('--scroll-footer-height', `${footer?.getBoundingClientRect().height ?? 0}px`);
    }

    const observer = new ResizeObserver(update);
    observer.observe(header);
    if (footer) observer.observe(footer);
    update();

    return () => {
      observer.disconnect();
      root.style.removeProperty('--scroll-header-height');
      root.style.removeProperty('--scroll-footer-height');
    };
  }, [headerRef, footerRef, enabled, compact]);
}

function revealFragment(target, behavior) {
  target.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start', behavior });
}

export function useFragmentNavigation() {
  useEffect(() => {
    let historyFrame = 0;

    function revealCurrentFragment() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) revealFragment(target, 'instant');
    }

    function followFragmentLink(event) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest?.('a[href^="#"]:not([target]):not([download])');
      const target = link && document.getElementById(link.hash.slice(1));
      if (!target) return;

      event.preventDefault();
      if (link.hash !== window.location.hash) window.history.pushState(null, '', link.hash);
      revealFragment(target, 'auto');
    }

    function restoreFragment() {
      window.cancelAnimationFrame(historyFrame);
      historyFrame = window.requestAnimationFrame(revealCurrentFragment);
    }

    // The initial fragment can arrive before React renders its target.
    if (performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') revealCurrentFragment();
    document.addEventListener('click', followFragmentLink);
    window.addEventListener('popstate', restoreFragment);

    return () => {
      document.removeEventListener('click', followFragmentLink);
      window.removeEventListener('popstate', restoreFragment);
      window.cancelAnimationFrame(historyFrame);
    };
  }, []);
}
