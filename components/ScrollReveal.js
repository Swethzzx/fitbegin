'use client';
import { useEffect } from 'react';

/** Fades in [data-reveal] elements. Content stays visible if JavaScript is off. */
export default function ScrollReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        target.classList.remove('reveal-hidden');
        observer.unobserve(target);
      }),
      { threshold: 0.1 },
    );
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal-hidden');
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return null;
}
