import React, { useState } from 'react';
import { 
  Sparkles, Image as ImageIcon, ArrowRight, TrendingUp, 
  Globe, Trees, Droplets, Zap, ShieldCheck, Copy, Check,
  Share2, Eye, Compass, BookOpen, Layers
} from 'lucide-react';
import { TOPIC_SUGGESTIONS } from '../data/mockTemplates';
import { InspireGallery } from '../components/InspireGallery';
import { EnvironmentalFactsCard } from '../components/EnvironmentalFactsCard';
import { getHistory } from '../utils/storage';
import { ScrollJourney } from '../components/ScrollJourney';
import confetti from 'canvas-confetti';

export const Dashboard = ({ setActivePage, setSelectedTopic, setPosterPresetData, showToast }) => {
  const [quickSloganTopic, setQuickSloganTopic] = useState('Plastic Free Oceans');
  const [quickSlogan, setQuickSlogan] = useState('Turn the tide on ocean plastic: Choose reusable, protect marine life.');
  const [isGeneratingSlogan, setIsGeneratingSlogan] = useState(false);
  const [copied, setCopied] = useState(false);

  const history = getHistory();
  const recentPosters = history.filter(item => item.type === 'poster').slice(0, 2);
  const recentPosts = history.filter(item => item.type !== 'poster').slice(0, 3);

  const handleQuickSlogan = () => {
    setIsGeneratingSlogan(true);
    setTimeout(() => {
      const ideas = [
        `Small choices against ${quickSloganTopic.toLowerCase()}, giant victories for Mother Earth!`,
        `Every drop counts, every action matters: Stand for ${quickSloganTopic.toLowerCase()} today.`,
        `Restore, replenish, renew: Unite against ${quickSloganTopic.toLowerCase()}.`,
        `Be the change our biosphere needs: Champion ${quickSloganTopic.toLowerCase()}.`,
        `There is no Planet B: Act now on ${quickSloganTopic.toLowerCase()}.`
      ];
      const randomSlogan = ideas[Math.floor(Math.random() * ideas.length)];
      setQuickSlogan(randomSlogan);
      setIsGeneratingSlogan(false);
      try {
        confetti({ particleCount: 35, spread: 60, origin: { y: 0.8 } });
      } catch (e) {}
    }, 400);
  };

  const handleCopySlogan = () => {
    navigator.clipboard.writeText(quickSlogan);
    setCopied(true);
    showToast('Slogan copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSelectTopic = (topicName) => {
    if (setSelectedTopic) setSelectedTopic(topicName);
    setActivePage('content-gen');

  };

  return (
    <ScrollJourney>
      {/* Hero Section */}
      <section className="dashboard-hero relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0f141c] via-[#0c0f16] to-[#07090d] border border-eco-500/20 p-6 sm:p-10 shadow-2xl">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-eco-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-eco-500/10 border border-eco-500/30 text-eco-400 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>A little inspiration. A greener planet.</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.15]">
            Big ideas.<br /> <span className="gradient-text-eco">Lasting impact.</span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            Give your cause a voice. Turn environmental ideas into meaningful stories, shareable campaigns, and beautiful posters with EcoGen AI.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => { setActivePage('content-gen');  }}
              className="btn-primary"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Content Studio</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => { setActivePage('poster-gen');  }}
              className="btn-secondary"
            >
              <ImageIcon className="w-4 h-4 text-teal-400" />
              <span>Design Visual Poster</span>
            </button>
          </div>
        </div>

        {/* Floating Quick Stats Counter Strip */}
        <div className="mt-10 pt-8 border-t border-[#1a222f]/60 grid grid-cols-2 xl:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-[#080b0f]/60 border border-[#161d29]">
            <div className="text-2xl font-bold font-display text-white">1,400+</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-eco-400" /> Campaigns Generated
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#080b0f]/60 border border-[#161d29]">
            <div className="text-2xl font-bold font-display text-emerald-300">890+</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <ImageIcon className="w-3 h-3 text-emerald-400" /> Posters Designed
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#080b0f]/60 border border-[#161d29]">
            <div className="text-2xl font-bold font-display text-cyan-300">45k+</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <Globe className="w-3 h-3 text-cyan-400" /> Awareness Reach
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#080b0f]/60 border border-[#161d29]">
            <div className="text-2xl font-bold font-display text-amber-300">5 SDGs</div>
            <div className="text-xs text-slate-400 mt-1 flex items-center gap-1">
              <ShieldCheck className="w-3 h-3 text-amber-400" /> UN Goals Aligned
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Quick Slogan Generator Box */}
      <section className="glass-card p-6 sm:p-8 border-eco-500/20 bg-gradient-to-r from-[#0b0f15] to-[#090c11]">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-md">
            <div className="flex items-center gap-2 text-eco-400 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Instant AI Slogan Crafter</span>
            </div>
            <h3 className="text-xl font-display font-bold text-white">
              Need an instant punchy environmental tagline?
            </h3>
            <p className="text-sm text-slate-400">
              Type any environmental topic or select a trending challenge below to test our generation engine immediately.
            </p>
          </div>

          <div className="w-full lg:w-auto flex-1 max-w-xl space-y-3">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={quickSloganTopic}
                onChange={(e) => setQuickSloganTopic(e.target.value)}
                placeholder="e.g. Save Water, Stop Plastic, Clean Energy..."
                className="glass-input flex-1 text-sm"
              />
              <button
                onClick={handleQuickSlogan}
                disabled={isGeneratingSlogan || !quickSloganTopic.trim()}
                className="btn-primary text-sm whitespace-nowrap"
              >
                {isGeneratingSlogan ? (
                  <>
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                    <span>Crafting...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate Slogan</span>
                  </>
                )}
              </button>
            </div>

            {/* Slogan Result box */}
            {quickSlogan && (
              <div className="p-4 rounded-xl bg-[#07090c] border border-eco-500/30 flex items-center justify-between gap-3 animate-fade-in">
                <p className="text-sm font-medium text-emerald-200 italic">
                  "{quickSlogan}"
                </p>
                <button
                  onClick={handleCopySlogan}
                  className="p-2 rounded-lg bg-[#11161f] hover:bg-[#181f2c] text-eco-400 hover:text-white transition-colors shrink-0"
                  title="Copy Slogan"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Environmental Facts & Scientific Insights Section */}
      <EnvironmentalFactsCard
        setActivePage={setActivePage}
        setSelectedTopic={setSelectedTopic}
        setPosterPresetData={setPosterPresetData}
        showToast={showToast}
      />

      {/* Trending Environmental Topics Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-eco-400" />
              <span>Explore Key Environmental Focus Areas</span>
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Select a priority topic to auto-fill the AI Content Generator
            </p>
          </div>
          <button
            onClick={() => { setActivePage('content-gen');  }}
            className="text-xs font-semibold text-eco-400 hover:text-eco-300 flex items-center gap-1 cursor-pointer"
          >
            <span>All Categories</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {TOPIC_SUGGESTIONS.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleSelectTopic(item.topic)}
              className="glass-card glass-card-hover p-4 cursor-pointer group flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-md bg-eco-500/10 text-eco-400 border border-eco-500/20">
                  {item.category}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-eco-400 group-hover:translate-x-1 transition-all" />
              </div>

              <h3 className="font-semibold text-slate-100 text-sm mt-3 mb-2 group-hover:text-eco-300 transition-colors">
                {item.topic}
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-slate-400">
                <Sparkles className="w-3 h-3 text-eco-400" />
                <span>Create campaign</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <InspireGallery posters={recentPosters} posts={recentPosts}
        setActivePage={setActivePage} setPosterPresetData={setPosterPresetData} />
    </ScrollJourney>
  );
};
