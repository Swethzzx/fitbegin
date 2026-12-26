'use client';
import { useState } from 'react';
import { footerColumns } from '@/data/content';
import ModalButton from './ModalButton';

const socials = [['IG', 'Instagram', 'https://www.instagram.com/'], ['in', 'LinkedIn', 'https://www.linkedin.com/'], ['Bē', 'Behance', 'https://www.behance.net/']];

export default function Footer() {
  const [message, setMessage] = useState('');

  const subscribe = (e) => {
    e.preventDefault();
    const input = e.currentTarget.elements.email;
    if (!input.value || !input.checkValidity()) {
      setMessage('Please enter a valid email address.');
      input.focus();
      return;
    }
    setMessage('Thanks! This is a demo, so your email was not stored.');
    e.currentTarget.reset();
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="brand">
            <p className="footer-logo">FITBEGIN</p>
            <p>Curated journeys, cinematic cars, concierge drivers—engineered for bold, confident explorers.</p>
            <div className="status">
              <i aria-hidden="true" />
              <p><small>LIVE FLEET STATUS</small><b>48 cities</b><strong>active now</strong></p>
            </div>
            <ul className="socials">
              {socials.map(([short, label, href]) => (
                <li key={label}><a href={href} target="_blank" rel="noreferrer" aria-label={label}>{short}</a></li>
              ))}
            </ul>
          </div>
          {footerColumns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map((link) => (
                  <li key={link}>
                    {link === 'About Us'
                      ? <a href="#about">{link}</a>
                      : <ModalButton modal={{ title: link, text: 'This page is not part of the home page design.' }}>{link}</ModalButton>}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="alerts">
            <h2>Signal Alerts</h2>
            <p>Drop your email for crew-only dropoffs, prototype reveals, and midnight road calls.</p>
            <form onSubmit={subscribe} noValidate>
              <input type="email" name="email" placeholder="you@email.com" aria-label="Email address" />
              <button type="submit">Notify</button>
            </form>
            <p className="note" role="status">{message || 'No spam. Just bespoke invites and route whispers.'}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 FitBegin. Crafted for motion over stasis.</p>
          <p>Need a bespoke route? <ModalButton modal={{ title: 'Request a curator call', form: true }}>Request a curator call</ModalButton></p>
        </div>
      </div>
    </footer>
  );
}
