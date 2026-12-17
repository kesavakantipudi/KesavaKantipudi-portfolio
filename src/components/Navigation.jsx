import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const sections = ['home', 'about', 'skills', 'projects', 'contact'];

export default function Navigation({ resumeUrl }) {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const header = useRef(null);
  const navigation = useRef(null);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme !== 'light');
  }, []);

  function onToggleTheme() {
    const theme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = isDark ? '#F6F8F5' : '#0B1017';
    setIsDark(!isDark);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // A blocked storage API should not prevent switching themes.
    }
  }

  useEffect(() => {
    const nav = navigation.current;
    const link = nav.querySelector('[aria-current]');
    function positionIndicator() {
      nav.style.setProperty('--indicator-left', link.offsetLeft + 'px');
      nav.style.setProperty('--indicator-width', link.offsetWidth + 'px');
    }
    const observer = new ResizeObserver(positionIndicator);
    observer.observe(nav);
    observer.observe(link);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    const targets = sections.map(id => document.getElementById(id));
    function update() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const threshold = Math.max(header.current.offsetHeight + 2, window.innerHeight / 3);
      const current = targets.findLast(section => section.getBoundingClientRect().top <= threshold);
      setActive(atEnd ? 'contact' : current?.id ?? 'home');
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        toggle.current.focus();
      }
    }
    const observer = new ResizeObserver(() => {
      if (!toggle.current.offsetWidth) setOpen(false);
    });
    observer.observe(toggle.current);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <a className="skip-link" href="#home">Skip to content</a>
      <div className="page-width nav-inner">
        <a href="#home" aria-label="Kesava / Portfolio — Kesava Kantipudi home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark" />
          <span>Kesava <span>/</span> Portfolio</span>
        </a>
        <button ref={toggle} className="menu-toggle icon-button" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation" onClick={() => setOpen(!open)}>
          <Icon name={open ? 'close' : 'menu'} />
        </button>
        <nav ref={navigation} id="navigation" aria-label="Main" className={open ? 'is-open' : ''}>
          {sections.map(id => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}>
              {id[0].toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            <Icon name={isDark ? 'sun' : 'moon'} />
          </button>
          <a className="intro-button" href={resumeUrl} download="Kesava-Kantipudi-Resume.pdf" onClick={() => setOpen(false)}>
            Resume <Icon name="external" size={16} />
          </a>
        </div>
      </div>
    </header>
  );
}
