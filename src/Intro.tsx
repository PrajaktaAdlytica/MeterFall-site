import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function Intro() {
  const { pathname } = useLocation();
  const frame = useRef<HTMLIFrameElement>(null);
  const [open, setOpen] = useState(() => {
    try { return location.pathname === '/' && !sessionStorage.getItem('meterfall:intro-seen'); }
    catch { return location.pathname === '/'; }
  });
  useEffect(() => {
    if (!open || pathname !== '/') return;
    const root = document.getElementById('main');
    const header = document.querySelector<HTMLElement>('.site-header');
    const footer = document.querySelector<HTMLElement>('.site-footer');
    const targets = [root, header, footer].filter(Boolean) as HTMLElement[];
    targets.forEach(el => el.inert = true);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let closing = false;
    let timer: ReturnType<typeof setTimeout>;
    const close = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== frame.current?.contentWindow || e.data?.type !== 'meterfall:intro-enter') return;
      if (closing) return;
      closing = true;
      frame.current?.parentElement?.classList.add('intro-exiting');
      try { sessionStorage.setItem('meterfall:intro-seen', '1'); } catch { /* Storage is optional. */ }
      timer = setTimeout(() => {
        setOpen(false);
        requestAnimationFrame(() => root?.focus({ preventScroll: true }));
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500);
    };
    window.addEventListener('message', close);
    return () => {
      clearTimeout(timer);
      targets.forEach(el => el.inert = false);
      document.body.style.overflow = overflow;
      window.removeEventListener('message', close);
    };
  }, [open, pathname]);
  if (!open || pathname !== '/') return null;
  return <div className="intro-overlay" role="dialog" aria-modal="true" aria-label="Welcome to MeterFall" data-lenis-prevent>
    <iframe ref={frame} src="/intro.html" title="MeterFall interactive introduction" onLoad={() => frame.current?.contentWindow?.focus()} />
  </div>;
}
