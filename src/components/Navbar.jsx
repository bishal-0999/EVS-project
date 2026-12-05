import React, { useEffect, useRef } from 'react';
import { Leaf, Sparkles, Image, History, Info, LayoutDashboard, Share2 } from 'lucide-react';

const items = [
  { id: 'dashboard', label: 'Discover', icon: LayoutDashboard },
  { id: 'content-gen', label: 'Content', icon: Sparkles },
  { id: 'social-gen', label: 'Social', icon: Share2 },
  { id: 'poster-gen', label: 'Posters', icon: Image },
  { id: 'history', label: 'History', icon: History },
  { id: 'about', label: 'About', icon: Info },
];

export function Navbar({ activePage, setActivePage, historyCount = 0 }) {
  const navigation = useRef(null);
  useEffect(() => {
    const selected = navigation.current?.querySelector('[aria-current="page"]');
    if (selected && navigation.current.scrollWidth > navigation.current.clientWidth) {
      navigation.current.scrollTo({ left: selected.offsetLeft - navigation.current.clientWidth / 2 + selected.offsetWidth / 2, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }
  }, [activePage]);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="header-inner">
        <button className="brand" onClick={() => setActivePage('dashboard')} aria-label="EcoGen AI home">
          <span className="brand-icon"><Leaf size={23} /></span>
          <span className="brand-name">EcoGen<span className="brand-ai">AI</span><small>Ideas for a greener world</small></span>
        </button>
        <nav className="primary-nav" aria-label="Main navigation" ref={navigation}>
          {items.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setActivePage(id)} aria-current={activePage === id ? 'page' : undefined} className={`nav-link ${activePage === id ? 'is-active' : ''}`}>
              <Icon size={17} /><span>{label}</span>
              {id === 'history' && historyCount > 0 && <span className="nav-count">{historyCount}</span>}
            </button>
          ))}
        </nav>
        <button className="header-create" onClick={() => setActivePage('content-gen')}><Sparkles size={16} /><span>Create campaign</span></button>
      </div>
    </header>
  );
}
