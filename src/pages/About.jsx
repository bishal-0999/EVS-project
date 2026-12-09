import React from 'react';
import { ArrowUpRight, ArrowRight, Leaf, Sparkles, Globe2, Image, Share2 } from 'lucide-react';
import { SDG_GOALS } from '../data/sdgData';
import { ABOUT_PHOTO } from '../data/siteVisuals';
import './About.css';

const steps = [
  ['Make it personal.', 'Choose an environmental topic, audience, language, and tone. Shape the message around the people you want to reach.'],
  ['Give your ideas a voice.', 'Create awareness articles, learning material, slogans, and social captions with audience-aware prompts.'],
  ['Turn words into action.', 'Design a poster, export your work, and keep your creations in history for your next campaign.'],
];
const tools = [
  { icon: Globe2, title: 'Discover', text: 'Explore environmental topics and find a cause to care about.', page: 'dashboard' },
  { icon: Sparkles, title: 'Content', text: 'Make complex ideas easier to understand, in your audience’s language.', page: 'content-gen' },
  { icon: Image, title: 'Posters', text: 'Create visual messages that people can see, save, and share.', page: 'poster-gen' },
  { icon: Share2, title: 'Social', text: 'Take your message to the platforms where conversations happen.', page: 'social-gen' },
];

export const About = ({ setActivePage }) => (
  <div className="about-page">
    <section className="about-hero" aria-labelledby="about-title">
      <div className="about-topline"><span><Leaf size={17} /> ABOUT ECOGEN AI</span><span>BMSIT · EVS MINI PROJECT</span></div>
      <div className="about-hero-copy">
        <p className="about-eyebrow">A little awareness. A lasting difference.</p>
        <h1 id="about-title">Better words.<br />A <em>greener</em> world.</h1>
        <div className="about-hero-bottom"><p>We’re making environmental awareness easier to create, easier to understand, and easier to share.</p><a href="#about-story" onClick={(event) => { event.preventDefault(); const story = document.getElementById('about-story'); story?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); story?.focus({ preventScroll: true }); }} className="about-story-link">Our story <ArrowRight size={20} /></a></div>
      </div>
      <figure className="about-landscape"><img src={ABOUT_PHOTO.src} alt={ABOUT_PHOTO.alt} fetchPriority="high" /><figcaption><span>ONE PLANET. MANY VOICES.</span><a href={ABOUT_PHOTO.creditUrl} target="_blank" rel="noreferrer">Photography / Unsplash <ArrowUpRight size={14} /></a></figcaption></figure>
    </section>

    <section className="about-story about-section" id="about-story" tabIndex={-1} aria-labelledby="about-story-title">
      <p className="about-eyebrow">01 / WHY WE EXIST</p>
      <div><h2 id="about-story-title">Big challenges need<br /><em>clear conversations.</em></h2><div className="about-story-columns"><p>Environmental information can feel complicated. Dense reports and unfamiliar language can stand between a good idea and the people who could act on it.</p><p>EcoGen AI is our response: a place for students, educators, and communities to turn environmental knowledge into useful, approachable messages. From a campus campaign to a simple everyday tip, every voice has a place.</p></div></div>
    </section>

    <section className="about-tools about-section" aria-labelledby="about-tools-title">
      <div className="about-section-heading"><div><p className="about-eyebrow">02 / WHAT YOU CAN DO</p><h2 id="about-tools-title">One idea.<br />Many ways to <em>share it.</em></h2></div><p>Go from curiosity to a message<br />you can make your own.</p></div>
      <div className="about-tools-grid">{tools.map(({ icon: Icon, title, text, page }, i) => <button key={page} type="button" className="about-tool" onClick={() => setActivePage(page)}><div className="about-tool-top"><Icon size={24} strokeWidth={1.5} /><span>0{i + 1}</span></div><h3>{title} <ArrowUpRight size={23} /></h3><p>{text}</p></button>)}</div>
    </section>

    <section className="about-process about-section" aria-labelledby="about-process-title">
      <div><p className="about-eyebrow">03 / HOW IT WORKS</p><h2 id="about-process-title">From a thought<br />to <em>something tangible.</em></h2><p className="about-process-note">You bring the purpose.<br />EcoGen helps shape the message.</p></div>
      <ol>{steps.map(([title, text], i) => <li key={title}><span className="about-step-number">0{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
    </section>

    <section className="about-goals about-section" aria-labelledby="about-goals-title">
      <div className="about-section-heading"><div><p className="about-eyebrow">04 / A SHARED DIRECTION</p><h2 id="about-goals-title">Small steps.<br /><em>Global goals.</em></h2></div><p>Our project connects environmental education with five UN Sustainable Development Goals.</p></div>
      <div className="about-goal-list">{SDG_GOALS.map(goal => <div className="about-goal" key={goal.number}><span className="about-goal-number">SDG {String(goal.number).padStart(2, '0')}</span><h3>{goal.title}</h3><p>{goal.description}</p></div>)}</div>
    </section>

    <section className="about-academic about-section" aria-labelledby="about-academic-title">
      <div><p className="about-eyebrow">05 / MADE WITH PURPOSE</p><h2 id="about-academic-title">A student project.<br />A shared <em>responsibility.</em></h2><p className="about-academic-description">Built at BMSIT for Environmental Studies (EVS), exploring how technology can support environmental learning and creative communication.</p><p className="about-department">Department of Artificial Intelligence and Machine Learning<br /><span>EVS Mini Project</span></p></div>
      <div className="about-build"><p className="about-eyebrow">BEHIND THE EXPERIENCE</p><dl><div><dt>Interface</dt><dd>React · Vite · Tailwind CSS</dd></div><div><dt>Generation</dt><dd>Node.js · Express · Gemini AI</dd></div><div><dt>Poster exports</dt><dd>html-to-image · jsPDF</dd></div><div><dt>Saved creations</dt><dd>Browser storage · JSON export</dd></div></dl></div>
    </section>

    <section className="about-cta" aria-labelledby="about-cta-title"><Leaf size={32} strokeWidth={1.4} /><p className="about-eyebrow">YOUR NEXT IDEA STARTS HERE</p><h2 id="about-cta-title">Let’s make something<br /><em>that matters.</em></h2><button type="button" onClick={() => setActivePage('content-gen')}>Start creating <ArrowUpRight size={21} /></button><span className="about-cta-signature">ECOGEN AI / IDEAS FOR A GREENER WORLD</span></section>
  </div>
);
