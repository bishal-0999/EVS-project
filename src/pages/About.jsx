import React from 'react';
import { 
  Leaf, Info, ShieldCheck, Target, Cpu, Code2, 
  Layers, CheckCircle2, ArrowRight, Sparkles, Globe, 
  Database, Image as ImageIcon, BookOpen
} from 'lucide-react';
import { SDG_GOALS, PROJECT_METRICS } from '../data/sdgData';

export const About = ({ setActivePage }) => {
  return (
    <div className="space-y-12 pb-10">
      
      {/* Page Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#112319] via-[#0d1a13] to-[#080f0c] border border-eco-500/20 p-8 sm:p-12 shadow-2xl">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 border border-eco-500/30 text-eco-400 text-xs font-semibold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Academic Mini Project Documentation</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
            About <span className="gradient-text-eco">EcoGen AI</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A comprehensive generative AI platform engineered to accelerate environmental literacy, empower student-led campaigns, and bridge the gap between complex climate science and engaging digital advocacy.
          </p>
        </div>
      </section>

      {/* Project Abstract & Motivation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        <div className="glass-card p-6 sm:p-8 border-eco-500/20 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-eco-400 text-xs font-bold uppercase tracking-wider">
              <Target className="w-4 h-4" />
              <span>Problem Statement</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              The Climate Communication Barrier
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              While environmental crises like global warming, plastic saturation, and deforestation worsen daily, public advocacy often struggles with communication fatigue. Traditional scientific reports are dense and inaccessible, while grassroots activists lack high-end graphic design tools and content copywriting resources to launch frequent, high-impact digital campaigns.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#0a1510] border border-[#193324] text-xs text-slate-400">
            💡 <strong>Objective:</strong> Automate the end-to-end synthesis of contextual slogans, multi-platform social posts, educational fact sheets, and high-DPI posters using modern Generative AI techniques.
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8 border-eco-500/20 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>The EcoGen Solution</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              AI-Driven Multi-Format Advocacy
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              EcoGen AI democratizes environmental content creation by enabling anyone—from student clubs to educators—to generate customized, scientifically grounded awareness assets in seconds. Its dual-engine architecture combines rich linguistic prompt orchestration with a client-side WYSIWYG graphical canvas for instant poster exporting.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#0a1510] border border-[#193324] text-xs text-slate-400">
            🌱 <strong>Impact:</strong> Reduces campaign preparation time from hours to seconds, multiplying digital awareness throughput across campuses and social media channels.
          </div>
        </div>
      </section>

      {/* UN Sustainable Development Goals (SDG) Alignment Matrix */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Globe className="w-4 h-4" />
              <span>Global Framework</span>
            </div>
            <h2 className="text-2xl font-display font-bold text-white mt-1">
              Alignment with UN Sustainable Development Goals
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {SDG_GOALS.map((sdg) => (
            <div
              key={sdg.number}
              className="glass-card p-5 border-[#1f3729] flex flex-col justify-between group hover:border-eco-500/50 transition-all"
            >
              <div>
                <div 
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-white text-base shadow-md mb-3"
                  style={{ backgroundColor: sdg.color }}
                >
                  {sdg.number}
                </div>
                <h3 className="font-bold text-slate-100 text-sm mb-2">
                  SDG {sdg.number}: {sdg.title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {sdg.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#182d21] text-[11px] font-semibold" style={{ color: sdg.color }}>
                Key Target Active
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* System Architecture & Workflow Diagram */}
      <section className="glass-card p-6 sm:p-8 border-eco-500/20 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-eco-400 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>Technical Methodology</span>
          </div>
          <h2 className="text-2xl font-display font-bold text-white mt-1">
            System Architecture & Pipeline Flow
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            EcoGen AI employs a modular full-stack web architecture designed for low latency, offline resiliency, and seamless AI scaling.
          </p>
        </div>

        {/* Architecture Flow Box */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#09120d] border border-[#182e21]">
          
          <div className="p-4 rounded-xl bg-[#0f1d15] border border-[#1e3829] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-eco-400">Step 1</span>
              <Code2 className="w-4 h-4 text-slate-400" />
            </div>
            <h4 className="text-sm font-bold text-white">Client Input Studio</h4>
            <p className="text-xs text-slate-400">
              User selects topic, tone, format (Social/Slogan/Quiz), target audience, and layout presets in React UI.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0f1d15] border border-[#1e3829] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-teal-400">Step 2</span>
              <Sparkles className="w-4 h-4 text-slate-400" />
            </div>
            <h4 className="text-sm font-bold text-white">AI Inference Engine</h4>
            <p className="text-xs text-slate-400">
              Context-augmented prompt synthesizing environmental facts, hashtag generation, and readability tuning.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0f1d15] border border-[#1e3829] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-cyan-400">Step 3</span>
              <ImageIcon className="w-4 h-4 text-slate-400" />
            </div>
            <h4 className="text-sm font-bold text-white">WYSIWYG Canvas</h4>
            <p className="text-xs text-slate-400">
              Real-time SVG & typography composition with html-to-image high-DPI rasterization and PNG/JPEG export.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#0f1d15] border border-[#1e3829] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400">Step 4</span>
              <Database className="w-4 h-4 text-slate-400" />
            </div>
            <h4 className="text-sm font-bold text-white">Storage & Analytics</h4>
            <p className="text-xs text-slate-400">
              Indexed LocalStorage caching with JSON export capabilities, ready for MongoDB cloud synchronization.
            </p>
          </div>

        </div>
      </section>

      {/* Tech Stack Matrix */}
      <section className="space-y-6">
        <h2 className="text-2xl font-display font-bold text-white">
          Technologies & Frameworks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="glass-card p-5 border-[#1c3527] space-y-3">
            <span className="text-xs font-bold uppercase text-eco-400">Frontend Layer</span>
            <h4 className="text-base font-bold text-white">React 18 + Vite</h4>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>• Component-driven UI architecture</li>
              <li>• Lightning-fast HMR with Vite</li>
              <li>• Responsive hooks & state flow</li>
            </ul>
          </div>

          <div className="glass-card p-5 border-[#1c3527] space-y-3">
            <span className="text-xs font-bold uppercase text-teal-400">Design System</span>
            <h4 className="text-base font-bold text-white">Tailwind CSS</h4>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>• Custom ecological color palettes</li>
              <li>• Glassmorphic backdrops & glows</li>
              <li>• Lucide-React SVG icon suite</li>
            </ul>
          </div>

          <div className="glass-card p-5 border-[#1c3527] space-y-3">
            <span className="text-xs font-bold uppercase text-amber-400">Poster Rendering</span>
            <h4 className="text-base font-bold text-white">HTML-to-Image / Canvas</h4>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>• DOM rasterization at 2x DPI</li>
              <li>• Square, Story & Banner aspect ratios</li>
              <li>• Client-side lossless PNG export</li>
            </ul>
          </div>

          <div className="glass-card p-5 border-[#1c3527] space-y-3">
            <span className="text-xs font-bold uppercase text-cyan-400">Backend & AI</span>
            <h4 className="text-base font-bold text-white">Node.js / Express</h4>
            <ul className="space-y-1 text-xs text-slate-400">
              <li>• REST API architecture</li>
              <li>• Pre-configured for Gemini API</li>
              <li>• CORS and JSON middleware</li>
            </ul>
          </div>

        </div>
      </section>

      {/* Bottom CTA to start generating */}
      <section className="glass-card p-8 border-eco-500/30 text-center space-y-4 bg-gradient-to-r from-[#0d1e15] to-[#0a1811]">
        <h3 className="text-2xl font-display font-bold text-white">
          Ready to create your first environmental campaign?
        </h3>
        <p className="text-sm text-slate-300 max-w-xl mx-auto">
          Start generating viral educational posts, punchy slogans, and printable posters right now.
        </p>
        <div className="flex justify-center gap-4 pt-2">
          <button
            onClick={() => { setActivePage('content-gen'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-primary"
          >
            <Sparkles className="w-4 h-4" />
            <span>Open Content Generator</span>
          </button>
          <button
            onClick={() => { setActivePage('poster-gen'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="btn-secondary"
          >
            <ImageIcon className="w-4 h-4 text-teal-400" />
            <span>Open Poster Studio</span>
          </button>
        </div>
      </section>

    </div>
  );
};
