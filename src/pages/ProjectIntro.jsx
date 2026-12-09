import React, { useEffect, useRef } from 'react';
import { Globe2, Leaf, Waves, Sun } from 'lucide-react';
import './ProjectIntro.css';

const mission = 'An intelligent generative platform engineered to amplify environmental awareness, support UN Sustainable Development Goals, and empower youth-driven climate communication.';
const modules = [
  { name: 'Discover', page: 'dashboard', image: '/images/intro/discover-collage.jpg', artwork: 'discover' },
  { name: 'Content', page: 'content-gen', image: '/images/intro/content-watch.jpg', artwork: 'content' },
  { name: 'Posters', page: 'poster-gen', image: 'glacier', tag: 'Make your message seen', text: 'Shape your campaign with environmental imagery and bold words. Design, customise, and download.', label: 'Open Poster Studio' },
  { name: 'Social', page: 'social-gen', image: '/images/intro/social-portraits.jpg', artwork: 'social' },
];

export function ProjectIntro() {
  const root = useRef(null);
  const hero = useRef(null);
  const statement = useRef(null);
  useEffect(() => {
    const element = root.current;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = window.innerHeight;
      const bounds = hero.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -bounds.top / height));
      element.style.setProperty('--intro-progress', reduced.matches ? 0 : progress);
      const remaining = Math.max(1, document.documentElement.scrollHeight - height);
      element.style.setProperty('--intro-read', window.scrollY / remaining);
      const textBounds = statement.current.getBoundingClientRect();
      const reveal = (height * 0.85 - textBounds.top) / (height * 0.55);
      statement.current.querySelectorAll('[data-word]').forEach((word, index, all) => {
        word.style.opacity = reduced.matches || reveal > index / all.length ? '1' : '.24';
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return <div className="project-intro" ref={root}>
    <a className="intro-skip" href="#enter">Skip introduction</a>
    <header className="intro-header">
      <a href="#intro" className="intro-brand" aria-label="BMSIT introduction">BMSIT<span>Environmental studies</span></a>
      <div className="intro-header-mark" aria-hidden="true"><span /> <Globe2 size={18} /> <span /></div>
      <nav aria-label="Introduction navigation"><a href="#project">The project</a><a href="#modules">Explore</a><a className="intro-entry-link" href="#app">Enter website</a></nav>
      <div className="intro-reading" aria-hidden="true" />
    </header>

    <main id="intro-main" tabIndex={-1}>
      <section className="intro-hero" id="intro" ref={hero} aria-labelledby="intro-title">
        <div className="intro-hero-stage">
          <img className="intro-landscape" src="/images/intro/landscape.jpg" alt="A quiet mountain lake seen through a dark rocky cave" fetchpriority="high" />
          <div className="intro-scene-shade" />
          <div className="intro-hero-heading"><p className="intro-overline">BMSIT / EVS Mini Project</p><h1 id="intro-title">Our Environmental<br className="intro-mobile-break" /> Project</h1></div>
          <div className="intro-orbit" aria-hidden="true"><span className="intro-orbit-ring" /><div className="intro-molecule">{Array.from({ length: 17 }, (_, i) => <i key={i} style={{ '--bead-x': `${Math.sin(i * 1.25) * 68}px`, '--bead-y': `${(i - 8) * 16}px`, '--bead-delay': `${i * -0.35}s` }} />)}</div></div>
          <div className="intro-hero-bottom"><span>A shared planet.<br />A shared responsibility.</span><a href="#project">Scroll to explore <span className="intro-scroll-line" aria-hidden="true" /></a><span>Climate · Oceans · Land</span></div>
        </div>
      </section>

      <section className="intro-project" id="project" aria-labelledby="intro-project-title">
        <div className="intro-section-top"><span className="intro-overline">The purpose</span><span className="intro-overline">EcoGen AI / Academic project</span></div>
        <h2 className="intro-statement" id="intro-project-title" ref={statement} aria-label={mission}>{mission.split(' ').map((word, i) => <React.Fragment key={i}><span data-word aria-hidden="true">{word}</span>{' '}</React.Fragment>)}</h2>
        <div className="intro-project-notes">
          <div className="intro-symbols" aria-hidden="true"><Globe2 /><Waves /><Leaf /><Sun /></div>
          <div><p className="intro-overline">Academic submission</p><h3>Environmental Studies (EVS)</h3><p>Department of Artificial Intelligence and Machine Learning / EVS Mini Project.</p></div>
          <div><p className="intro-overline">Built for a sustainable planet</p><p>Designed for environmental awareness and climate advocacy.</p><p className="intro-stack">React · Vite · Tailwind · Node.js · Gemini AI Ready</p></div>
        </div>
        <div className="intro-sdgs"><div><span>SDG 13</span><strong>Climate Action</strong></div><div><span>SDG 14</span><strong>Oceans</strong></div><div><span>SDG 15</span><strong>Land</strong></div></div>
      </section>

      <section className="intro-modules" id="modules" aria-labelledby="intro-modules-title">
        <div className="intro-modules-heading"><p className="intro-overline">From awareness to action</p><h2 id="intro-modules-title">One planet.<br />Many ways to make a difference.</h2><p>Explore the tools inside EcoGen AI.</p></div>
        <div className="intro-module-stack">{modules.map((module, index) => <article className={`intro-module intro-module-${index}${module.artwork ? ` intro-module-artwork intro-artwork-${module.artwork}` : ''}`} key={module.name} aria-labelledby={`intro-${module.page}`}>
          {module.artwork ? <>
            <img src={module.image} alt="" loading="lazy" />
            <h3 id={`intro-${module.page}`}><a href={`#app/${module.page}`}>{module.name}</a></h3>
          </> : <>
            <img src={`/images/learn/${module.image}.jpg`} alt="" loading="lazy" />
            <div className="intro-module-shade" />
            <div className="intro-module-top"><span className="intro-overline">{module.tag}</span><span className="intro-overline">EcoGen AI</span></div>
            <h3 id={`intro-${module.page}`}>{module.name}</h3>
            <div className="intro-module-bottom"><p>{module.text}</p><a href={`#app/${module.page}`}>{module.label}</a></div>
          </>}
        </article>)}</div>
      </section>

      <section className="intro-enter" id="enter" aria-labelledby="intro-enter-title">
        <div className="intro-enter-orbit" aria-hidden="true"><Globe2 /></div>
        <p className="intro-overline">Your next step starts here</p><h2 id="intro-enter-title">Ideas for a<br /><em>greener world.</em></h2>
        <a className="intro-enter-button" href="#app">Enter website</a>
        <p className="intro-enter-note">Discover. Create. Inspire.</p>
        <div className="intro-final-line"><span>BMSIT · Environmental Studies</span><span>© {new Date().getFullYear()} EcoGen AI</span></div>
      </section>
    </main>
  </div>;
}
