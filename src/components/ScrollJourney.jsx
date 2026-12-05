import React, { Children, useEffect, useRef, useState } from 'react';
import { ArrowDown, Check } from 'lucide-react';

const chapters = [
  { id: 'discover', label: 'Discover', detail: 'A voice for the planet' },
  { id: 'create', label: 'Create', detail: 'Start with a few words' },
  { id: 'learn', label: 'Learn', detail: 'Ground your ideas in facts' },
  { id: 'explore', label: 'Explore', detail: 'Find your cause' },
  { id: 'inspire', label: 'Inspire', detail: 'Turn ideas into impact' },
];

export function ScrollJourney({ children }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = [...root.current.querySelectorAll('[data-chapter]')];
    // Reveal once, then leave content available while scrolling back up.
    const reveal = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          reveal.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    sections.forEach(section => reveal.observe(section));
    let frame;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const anchor = window.innerHeight * 0.4;
        let current = 0;
        sections.forEach((section, index) => {
          if (section.getBoundingClientRect().top <= anchor) current = index;
        });
        setActive(current);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      reveal.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const goTo = index => {
    const section = document.getElementById(`chapter-${chapters[index].id}`);
    section?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    section?.focus({ preventScroll: true });
  };

  return (
    <div className="journey-layout" ref={root}>
      <aside className="journey-rail">
        <p className="journey-eyebrow">THE ECOGEN EXPERIENCE</p>
        <nav aria-label="Dashboard sections" className="journey-nav">
          <span className="journey-indicator" style={{ '--chapter': active }} aria-hidden="true" />
          {chapters.map((chapter, index) => (
            <button key={chapter.id} onClick={() => goTo(index)} aria-current={active === index ? 'step' : undefined} className={`journey-link ${active === index ? 'is-active' : ''}`}>
              <span className="journey-marker" aria-hidden="true">{index < active ? <Check size={12} /> : <span />}</span>
              <span><strong>{chapter.label}</strong><small>{chapter.detail}</small></span>
            </button>
          ))}
        </nav>
        <div className="journey-caption"><ArrowDown size={16} /><span>Scroll to explore<br />Small steps. Real change.</span></div>
      </aside>
      <div className="journey-content">
        {Children.toArray(children).map((child, index) => (
          <section key={chapters[index].id} id={`chapter-${chapters[index].id}`} data-chapter={index} tabIndex={-1} aria-label={chapters[index].label} className={`journey-section ${index === 0 ? 'is-visible' : ''}`}>
            <div className="chapter-content">{child}</div>
          </section>
        ))}
      </div>
    </div>
  );
}
