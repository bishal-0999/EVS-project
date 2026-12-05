import React, { useState } from 'react';
import { ArrowRight, ArrowLeft, Sparkles, Image as ImageIcon, Lightbulb, BookOpen } from 'lucide-react';
import { ENVIRONMENTAL_FACTS, FACT_CATEGORIES } from '../data/environmentalFacts';
import { LEARN_VISUALS } from '../data/learnVisuals';

export const EnvironmentalFactsCard = ({ 
  setActivePage, 
  setSelectedTopic, 
  setPosterPresetData, 
  showToast 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  // Filtered facts based on category
  const filteredFacts = selectedCategory === 'All Categories'
    ? ENVIRONMENTAL_FACTS
    : ENVIRONMENTAL_FACTS.filter(f => f.category === selectedCategory);

  const activeFact = filteredFacts[currentIndex % filteredFacts.length] || ENVIRONMENTAL_FACTS[0];
  const visual = LEARN_VISUALS[activeFact.category];
  const canNavigate = filteredFacts.length > 1;

  const handleNextFact = () => setCurrentIndex(prev => (prev + 1) % filteredFacts.length);
  const handlePrevFact = () => setCurrentIndex(prev => (prev - 1 + filteredFacts.length) % filteredFacts.length);

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setCurrentIndex(0);
  };

  const handleGenerateContent = () => {
    if (setSelectedTopic) {
      setSelectedTopic(activeFact.category);
    }
    setActivePage('content-gen');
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
    if (showToast) {
      showToast(`Transferred fact into Visual Poster Studio!`, 'info');
    }
  };

  return (
    <section className="learn-editorial" aria-label="Environmental learning gallery">
      <div className="learn-heading">
        <div>
          <p className="learn-eyebrow"><Lightbulb size={15} /> Verified Knowledge Bank</p>
          <h2>Environmental Facts & Scientific Insights</h2>
          <p className="learn-intro">Authoritative, fact-checked ecological insights sourced from NASA, IPCC, UNEP, WHO, and FAO.</p>
        </div>
        <div className="learn-navigation">
          <span aria-live="polite">Fact {currentIndex + 1} / {filteredFacts.length}</span>
          <button type="button" onClick={handlePrevFact} disabled={!canNavigate} aria-label="Previous Fact"><ArrowLeft size={20} /></button>
          <button type="button" onClick={handleNextFact} disabled={!canNavigate} aria-label="Next Fact"><ArrowRight size={20} /></button>
        </div>
      </div>
      <nav className="learn-filters" aria-label="Fact categories">
        {FACT_CATEGORIES.map(category => (
          <button type="button" key={category} aria-pressed={selectedCategory === category} onClick={() => handleSelectCategory(category)}>{category}</button>
        ))}
      </nav>

      <article className="learn-feature" key={activeFact.id}>
        <div className="learn-cover">
          <figure className="learn-image learn-image-main">
            <img src={visual.main.src} alt={visual.main.alt} width="1400" height="933" loading="lazy" decoding="async" />
            <figcaption>{activeFact.category}</figcaption>
          </figure>
          <div className="learn-slogan-block">
            <span className="learn-kicker">A thought to act on</span>
            <h3 className="learn-slogan">{visual.slogan}</h3>
          </div>
        </div>
        <div className="learn-story">
          <figure className="learn-image learn-image-detail">
            <img src={visual.detail.src} alt={visual.detail.alt} width="1400" height="933" loading="lazy" decoding="async" />
          </figure>
          <div className="learn-fact-copy">
            <span className="learn-kicker">{activeFact.relatedSDG}</span>
            <h4>{activeFact.headline}</h4>
            <p>{activeFact.factText}</p>
          </div>
        </div>
        <div className="learn-action">
          <div><span className="learn-kicker">Make it matter</span><strong>Practical Action Tip</strong></div>
          <p>{activeFact.actionTip}</p>
        </div>
        <div className="learn-bottom">
          <div className="learn-source"><BookOpen size={16} /><p>Verified Source<br /><strong>{activeFact.source}</strong></p></div>
          <div className="learn-buttons">
            <button type="button" onClick={handleGenerateContent} className="learn-button learn-button-primary"><Sparkles size={16} />Generate Awareness Content</button>
            <button type="button" onClick={handleCreatePoster} className="learn-button"><ImageIcon size={16} />Create Poster</button>
          </div>
        </div>
        <div className="learn-photo-credits">Nature photography: <a href={visual.main.creditUrl} target="_blank" rel="noreferrer">Main image / Unsplash</a><span aria-hidden="true">·</span><a href={visual.detail.creditUrl} target="_blank" rel="noreferrer">Detail image / Unsplash</a></div>
      </article>
    </section>
  );
};
