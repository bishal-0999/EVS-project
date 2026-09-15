import React, { useState } from 'react';
import { Leaf, Sparkles, Image as ImageIcon, History, Info, LayoutDashboard, Menu, X, Share2 } from 'lucide-react';

export const Navbar = ({ activePage, setActivePage, historyCount = 0 }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'content-gen', label: 'Content Generator', icon: Sparkles, badge: 'AI' },
    { id: 'social-gen', label: 'Social Media', icon: Share2, badge: '4 Platforms' },
    { id: 'poster-gen', label: 'Poster Studio', icon: ImageIcon, badge: 'Visual' },
    { id: 'history', label: 'History', icon: History, count: historyCount },
    { id: 'about', label: 'About Project', icon: Info },
  ];

  const handleNav = (id) => {
    setActivePage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0a110d]/85 backdrop-blur-md border-b border-[#1b3124]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <div 
            onClick={() => handleNav('dashboard')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-eco-500 via-emerald-400 to-teal-300 p-0.5 shadow-lg shadow-eco-500/20 group-hover:shadow-eco-400/40 transition-all duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#0d1712] rounded-[10px] flex items-center justify-center">
                <Leaf className="w-5 h-5 text-eco-400 group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-emerald-100 to-eco-400">
                  EcoGen
                </span>
                <span className="text-xs font-bold px-1.5 py-0.5 rounded-md bg-eco-500/20 text-eco-400 border border-eco-500/30">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wide font-medium hidden sm:block">
                Environmental Awareness Suite
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNav(item.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-eco-400 bg-[#16271e] shadow-inner shadow-eco-950/60 border border-eco-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-[#132019]'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-eco-400' : 'text-slate-400'}`} />
                  <span>{item.label}</span>

                  {item.badge && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      {item.badge}
                    </span>
                  )}

                  {item.count !== undefined && item.count > 0 && (
                    <span className="text-[10px] font-semibold px-1.5 py-0.2 rounded-full bg-eco-500 text-slate-950">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Header Action CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => handleNav('content-gen')}
              className="btn-primary text-xs !py-2 !px-4"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Campaign</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-[#15231c] text-slate-300 hover:text-white border border-[#233b2c] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c1611] border-b border-[#1b3124] px-4 pt-2 pb-5 space-y-1 shadow-2xl">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'text-eco-400 bg-[#172b20] border border-eco-500/30'
                    : 'text-slate-300 hover:bg-[#132019] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.count !== undefined && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-eco-500 text-slate-950 font-bold">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
