import React, { useState } from 'react';
import { 
  Flame, Droplets, Waves, Wind, TreePine, Sun, Globe, 
  Recycle, ArrowRight, ArrowLeft, Sparkles, Image as ImageIcon, 
  Lightbulb, ShieldCheck, Bookmark, RefreshCw, BookOpen
} from 'lucide-react';
import { ENVIRONMENTAL_FACTS, FACT_CATEGORIES } from '../data/environmentalFacts';

const ICON_MAP = {
  Flame: Flame,
  Droplets: Droplets,
  Waves: Waves,
  Wind: Wind,
  TreePine: TreePine,
  Sun: Sun,
  Globe: Globe,
  Recycle: Recycle
};

export const EnvironmentalFactsCard = ({ 
  setActivePage, 
  setSelectedTopic, 
  setPosterPresetData, 
  showToast 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Filtered facts based on category
  const filteredFacts = selectedCategory === 'All Categories'
    ? ENVIRONMENTAL_FACTS
    : ENVIRONMENTAL_FACTS.filter(f => f.category === selectedCategory);

  const activeFact = filteredFacts[currentIndex % filteredFacts.length] || ENVIRONMENTAL_FACTS[0];
  const IconComponent = ICON_MAP[activeFact.icon] || Lightbulb;

  const handleNextFact = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredFacts.length);
      setIsTransitioning(false);
    }, 150);
  };

  const handlePrevFact = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + filteredFacts.length) % filteredFacts.length);
      setIsTransitioning(false);
    }, 150);
  };

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  const handleGenerateContent = () => {
    if (setSelectedTopic) {
      setSelectedTopic(activeFact.category);
    }
    setActivePage('content-gen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (showToast) {
      showToast(`Loaded topic "${activeFact.category}" into Content Generator!`, 'info');
    }
  };

  const handleCreatePoster = () => {
    if (setPosterPresetData) {
      setPosterPresetData({
        headline: activeFact.headline,
        subheadline: activeFact.factText,
        actionPoints: [
          activeFact.actionTip,
          `Learn more and advocate for ${activeFact.relatedSDG}`,
          'Adopt low-impact lifestyle habits daily'
        ],
        ctaText: `#ActOn${activeFact.category.replace(/\s+/g, '')}`,
        badgeText: activeFact.relatedSDG,
        organizer: 'EcoGen Awareness Initiative',
        bgColor: activeFact.bgColor,
        accentColor: activeFact.accentColor,
        iconType: activeFact.icon
      });
    }
    setActivePage('poster-gen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (showToast) {
      showToast(`Transferred fact into Visual Poster Studio!`, 'info');
    }
  };

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2 text-eco-400 text-xs font-bold uppercase tracking-wider">
            <Lightbulb className="w-4 h-4" />
            <span>Verified Knowledge Bank</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-white mt-1">
            Environmental Facts & Scientific Insights
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Authoritative, fact-checked ecological insights sourced from NASA, IPCC, UNEP, WHO, and FAO.
          </p>
        </div>

        {/* Fact Navigation Counter */}
        <div className="flex items-center gap-2 self-start md:self-auto">
          <span className="text-xs font-mono text-slate-400 px-3 py-1 rounded-lg bg-[#0c1611] border border-[#1b3325]">
            Fact <strong className="text-white">{(currentIndex % filteredFacts.length) + 1}</strong> of <strong>{filteredFacts.length}</strong>
          </span>
          <button
            onClick={handlePrevFact}
            className="p-2 rounded-xl bg-[#0e1a14] hover:bg-[#162c20] text-slate-300 hover:text-white border border-[#1e3b2b] transition-all"
            title="Previous Fact"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNextFact}
            className="p-2 rounded-xl bg-[#0e1a14] hover:bg-[#162c20] text-slate-300 hover:text-white border border-[#1e3b2b] transition-all"
            title="Next Fact"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {FACT_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleSelectCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-eco-500 text-slate-950 shadow-md font-bold'
                  : 'bg-[#0b1410] text-slate-400 hover:text-slate-200 border border-[#182e22]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Interactive Fact Card */}
      <div 
        className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 border-2 transition-all duration-300 bg-gradient-to-br ${activeFact.bgColor} border-white/15 shadow-2xl ${
          isTransitioning ? 'opacity-40 scale-[0.99]' : 'opacity-100 scale-100'
        }`}
        style={{
          boxShadow: `0 20px 50px -15px ${activeFact.accentColor}35`
        }}
      >
        {/* Ambient Glow */}
        <div 
          className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none"
          style={{ backgroundColor: activeFact.accentColor }}
        />

        <div className="relative z-10 space-y-5">
          
          {/* Top Bar: Category Pill, SDG Tag & Featured Icon */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span 
                className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md bg-black/40 border border-white/20"
                style={{ color: activeFact.accentColor }}
              >
                {activeFact.category}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-md bg-white/10 text-slate-200 border border-white/15 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: activeFact.accentColor }} />
                <span>{activeFact.relatedSDG}</span>
              </span>
            </div>

            <div 
              className="w-12 h-12 rounded-2xl p-2.5 backdrop-blur-md bg-white/10 border border-white/20 flex items-center justify-center shadow-lg"
              style={{ color: activeFact.accentColor }}
            >
              <IconComponent className="w-full h-full" />
            </div>
          </div>

          {/* Headline & Fact Body */}
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-display font-extrabold text-white leading-tight">
              {activeFact.headline}
            </h3>

            <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-4xl">
              {activeFact.factText}
            </p>
          </div>

          {/* Action Tip Box */}
          <div className="p-3.5 rounded-2xl backdrop-blur-md bg-black/40 border border-white/15 flex items-start gap-3 text-xs text-slate-200">
            <div 
              className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: activeFact.accentColor, color: '#09120e' }}
            >
              <Lightbulb className="w-3 h-3" />
            </div>
            <div>
              <strong className="text-white block mb-0.5">Practical Action Tip:</strong>
              <span>{activeFact.actionTip}</span>
            </div>
          </div>

          {/* Footer Source Attribution & Required Action Buttons */}
          <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-slate-400" />
              <span>Verified Source: <strong className="text-slate-200">{activeFact.source}</strong></span>
            </div>

            {/* Required Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              
              {/* 1. Next Fact Button */}
              <button
                type="button"
                onClick={handleNextFact}
                className="btn-secondary !py-2 !px-3.5 text-xs text-slate-200 hover:text-white"
              >
                <span>Next Fact</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* 2. Generate Awareness Content Button */}
              <button
                type="button"
                onClick={handleGenerateContent}
                className="btn-primary !py-2 !px-3.5 text-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Generate Awareness Content</span>
              </button>

              {/* 3. Create Poster Button */}
              <button
                type="button"
                onClick={handleCreatePoster}
                className="btn-secondary !py-2 !px-3.5 text-xs text-teal-300 border-teal-500/30 hover:border-teal-400"
              >
                <ImageIcon className="w-3.5 h-3.5 text-teal-400" />
                <span>Create Poster</span>
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
