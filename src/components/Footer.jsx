import React from 'react';
import { Leaf, Heart, Globe, Sparkles, ShieldCheck } from 'lucide-react';

export const Footer = ({ setActivePage }) => {
  return (
    <footer className="mt-20 border-t border-[#151c27] bg-[#06070a] text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Project Vision */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-eco-500 to-teal-400 p-0.5">
                <div className="w-full h-full bg-[#0b0e13] rounded-[6px] flex items-center justify-center">
                  <Leaf className="w-4 h-4 text-eco-400" />
                </div>
              </div>
              <span className="font-display font-bold text-lg text-white">EcoGen AI</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-eco-500/20 text-eco-300 border border-eco-500/30">
                Academic Project
              </span>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              An intelligent generative platform engineered to amplify environmental awareness, support UN Sustainable Development Goals (SDG 13, 14, 15), and empower youth-driven climate communication.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs px-2.5 py-1 rounded-lg bg-[#0e1219] text-emerald-300 border border-[#1a2230]">
                🌱 SDG 13: Climate Action
              </span>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-[#0e1219] text-cyan-300 border border-[#1a2230]">
                🌊 SDG 14: Oceans
              </span>
              <span className="text-xs px-2.5 py-1 rounded-lg bg-[#0e1219] text-amber-300 border border-[#1a2230]">
                🌲 SDG 15: Land
              </span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-3">
              Application Modules
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => { setActivePage('dashboard');  }}
                  className="hover:text-eco-400 transition-colors"
                >
                  Dashboard & Stats
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('content-gen');  }}
                  className="hover:text-eco-400 transition-colors"
                >
                  AI Content Generator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('poster-gen');  }}
                  className="hover:text-eco-400 transition-colors"
                >
                  Visual Poster Studio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('history');  }}
                  className="hover:text-eco-400 transition-colors"
                >
                  Campaign Archive
                </button>
              </li>
              <li>
                <button 
                  onClick={() => { setActivePage('about');  }}
                  className="hover:text-eco-400 transition-colors"
                >
                  Mini Project Overview
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Academic Credits */}
          <div>
            <h4 className="font-display font-semibold text-white text-sm tracking-wider uppercase mb-3">
              Academic Submission
            </h4>
            <div className="bg-[#0d1015] border border-[#181e2a] p-3.5 rounded-xl space-y-2 text-xs">
              <div className="flex items-center gap-1.5 text-eco-400 font-medium">
                <ShieldCheck className="w-4 h-4" />
                <span>Environmental Studies (EVS)</span>
              </div>
              <p className="text-slate-400">
                Department of Artificial Intelligence and Machine Learning / EVS Mini Project.
              </p>
              <div className="pt-2 border-t border-[#161c27] text-slate-500">
                Tech Stack: React • Vite • Tailwind • Node.js • Gemini AI Ready
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[#111720] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} EcoGen AI. Designed for Environmental Awareness & Climate Advocacy.</p>
          <div className="flex items-center gap-1">
            <span>Built with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for a Sustainable Planet</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
