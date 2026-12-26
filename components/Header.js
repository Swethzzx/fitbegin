'use client';
import { useEffect, useState } from 'react';
import { navLinks } from '@/data/content';
import ModalButton from './ModalButton';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  // Highlight the nav link for the section currently on screen.
  useEffect(() => {
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      const current = navLinks
        .map(({ id }) => ({ id, top: document.getElementById(id)?.getBoundingClientRect().top }))
        .filter(({ top }) => top !== undefined && top <= line)
        .sort((a, b) => b.top - a.top)[0];
      setActive(current?.id ?? 'home');
    };
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <header className="header">
      <div className="container header-row">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>FITBEGIN</a>
        <nav id="main-nav" className={`nav${open ? ' is-open' : ''}`} aria-label="Main">
          {navLinks.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className={active === id ? 'active' : undefined} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ModalButton className="btn-call" modal={{ title: 'Book a bespoke call', text: 'Leave your details and a coach will call you.', form: true }}>
          BESPOKE CALL
        </ModalButton>
        <button type="button" className="burger" aria-expanded={open} aria-controls="main-nav" aria-label="Toggle menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
