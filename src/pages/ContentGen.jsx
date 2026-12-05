import { LEARN_VISUALS } from '../data/learnVisuals';
import { AUDIENCES, getAudienceProfile } from '../../shared/audienceProfiles';
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Copy, Check, BookmarkPlus, RefreshCw, 
  Send, AlertCircle, Image as ImageIcon, ArrowRight,
  BookOpen, Layers, CheckCircle2, Globe, Users,
  ListFilter, MessageSquare, Lightbulb, Share2
} from 'lucide-react';
import { requestGenerateContent } from '../services/apiService';
import { saveHistoryItem } from '../utils/storage';
import confetti from 'canvas-confetti';

export const ContentGen = ({ 
  initialTopic = '', 
  presetData = null,
  setActivePage, 
  setPosterPresetData, 
  showToast,
  onHistoryUpdate 
}) => {
  // Form State
  const [topic, setTopic] = useState('Plastic Pollution');
  const [customTopic, setCustomTopic] = useState('');
  const [targetAudience, setTargetAudience] = useState('College Students');
  const [language, setLanguage] = useState('English');
  const [contentType, setContentType] = useState('Social Media Post');
  const [tone, setTone] = useState('Educational');

  // Async & Response State
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [generatedData, setGeneratedData] = useState(null);
  const [copiedSection, setCopiedSection] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  // Form options defined per specifications
  const topicOptions = [
    'Climate Change',
    'Plastic Pollution',
    'Water Conservation',
    'Air Pollution',
    'Deforestation',
    'Waste Management',
    'Renewable Energy',
    'Biodiversity',
    'Sustainable Transportation',
    'Custom Topic'
  ];

  const audienceOptions = AUDIENCES;

  const languageOptions = [
    { label: 'English', native: 'English' },
    { label: 'Hindi', native: 'हिंदी' },
    { label: 'Kannada', native: 'ಕನ್ನಡ' },
    { label: 'Telugu', native: 'తెలుగు' },
    { label: 'Tamil', native: 'தமிழ்' },
    { label: 'Assamese', native: 'অসমীয়া' }
  ];

  const contentTypeOptions = [
    { label: 'Awareness Article', desc: 'Detailed comprehensive guide' },
    { label: 'Educational Material', desc: 'Concept, objectives & case study' },
    { label: 'Poster Text', desc: 'Punchy headline & message for graphics' },
    { label: 'Social Media Post', desc: 'Viral captions with hashtags' },
    { label: 'Environmental Tips', desc: 'Actionable practical daily habits' }
  ];

  const toneOptions = [
    { label: 'Educational', desc: 'Scientific & conceptual' },
    { label: 'Motivational', desc: 'Inspiring & uplifting' },
    { label: 'Informative', desc: 'Data-driven & factual' },
    { label: 'Simple', desc: 'Easy & accessible to all' }
  ];

  // Load preset data if passed when reusing a history item
  useEffect(() => {
    if (presetData) {
      if (presetData.topic) {
        if (topicOptions.includes(presetData.topic)) {
          setTopic(presetData.topic);
        } else {
          setTopic('Custom Topic');
          setCustomTopic(presetData.topic);
        }
      }
      if (presetData.audience) setTargetAudience(presetData.audience);
      if (presetData.language) setLanguage(presetData.language);
      if (presetData.contentType) setContentType(presetData.contentType);
      if (presetData.tone) setTone(presetData.tone);

      // Restore generated preview if available
      if (presetData.rawResponse) {
        setGeneratedData(presetData.rawResponse);
        setIsSaved(true);
      } else if (presetData.content || presetData.title) {
        setGeneratedData({
          title: presetData.title || 'Loaded Campaign',
          shortDescription: presetData.shortDescription || (presetData.content ? presetData.content.slice(0, 180) + '...' : ''),
          mainContent: presetData.content || '',
          keyFacts: Array.isArray(presetData.keyFacts) && presetData.keyFacts.length > 0 
            ? presetData.keyFacts 
            : [`Focus Topic: ${presetData.topic || 'Sustainability'}`, `Audience: ${presetData.audience || 'General'}`],
          actionPoints: Array.isArray(presetData.actionPoints) && presetData.actionPoints.length > 0 
            ? presetData.actionPoints 
            : ['Share this knowledge with peers', 'Implement practical conservation steps today'],
          callToAction: presetData.callToAction || '#EcoGenAction',
          hashtags: Array.isArray(presetData.hashtags) && presetData.hashtags.length > 0 
            ? presetData.hashtags 
            : ['#EcoGenAI', '#Sustainability']
        });
        setIsSaved(true);
      }
    } else if (initialTopic) {
      if (topicOptions.includes(initialTopic)) {
        setTopic(initialTopic);
      } else {
        setTopic('Custom Topic');
        setCustomTopic(initialTopic);
      }
    }
  }, [initialTopic, presetData]);

  const handleGenerate = async (e) => {
    if (e) e.preventDefault();
    setError(null);

    const effectiveTopic = topic === 'Custom Topic' ? customTopic.trim() : topic;
    if (!effectiveTopic) {
      setError('Please specify a valid environmental topic.');
      showToast('Please specify a topic to generate content.', 'error');
      return;
    }

    setIsGenerating(true);
    setIsSaved(false);

    try {
      const response = await requestGenerateContent({
        topic: effectiveTopic,
        audience: targetAudience,
        language,
        contentType,
        tone
      });

      setGeneratedData(response);
      setIsGenerating(false);

      // Automatically save to localStorage with complete schema
      try {
        const fullContentText = `${response.shortDescription || ''}\n\n${response.mainContent || ''}\n\nCall to Action: ${response.callToAction || ''}`;
        saveHistoryItem({
          topic: effectiveTopic,
          audience: targetAudience,
          language,
          contentType,
          type: contentType.toLowerCase().includes('poster') ? 'poster-text' : 'article',
          generatedDate: new Date().toISOString(),
          title: response.title || `${effectiveTopic} - ${contentType}`,
          content: fullContentText,
          shortDescription: response.shortDescription || '',
          keyFacts: response.keyFacts || [],
          actionPoints: response.actionPoints || [],
          callToAction: response.callToAction || '',
          hashtags: response.hashtags || [],
          tone,
          rawResponse: response
        });
        setIsSaved(true);
        if (onHistoryUpdate) onHistoryUpdate();
      } catch (saveErr) {
        console.warn('Auto-save history error:', saveErr);
      }

      try {
        confetti({
          particleCount: 45,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch (err) {}

      if (response.notice) {
        showToast(response.notice, 'info');
      } else {
        showToast('Generated and saved to History!', 'success');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'An error occurred during content generation. Please try again.');
      setIsGenerating(false);
      showToast('Failed to generate content. Please try again.', 'error');
    }
  };

  const handleCopyText = (text, sectionName) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    showToast(`Copied ${sectionName} to clipboard!`, 'success');
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const handleCopyFullOutput = () => {
    if (!generatedData) return;
    const fullText = `${generatedData.title}

${generatedData.shortDescription}

${generatedData.mainContent}

KEY FACTS:
${generatedData.keyFacts.map(f => `• ${f}`).join('\n')}

ACTION POINTS:
${generatedData.actionPoints.map(a => `• ${a}`).join('\n')}

CALL TO ACTION:
${generatedData.callToAction}

${generatedData.hashtags.join(' ')}`;

    handleCopyText(fullText, 'Full Campaign');
  };

  const handleSaveToHistory = () => {
    if (!generatedData) return;
    const effectiveTopic = topic === 'Custom Topic' ? customTopic : topic;

    saveHistoryItem({
      topic: effectiveTopic,
      audience: targetAudience,
      language,
      contentType,
      type: contentType.toLowerCase().includes('poster') ? 'poster-text' : 'article',
      generatedDate: new Date().toISOString(),
      title: generatedData.title || `${effectiveTopic} - ${contentType}`,
      content: `${generatedData.shortDescription || ''}\n\n${generatedData.mainContent || ''}\n\nCall to action: ${generatedData.callToAction || ''}`,
      shortDescription: generatedData.shortDescription || '',
      keyFacts: generatedData.keyFacts || [],
      actionPoints: generatedData.actionPoints || [],
      callToAction: generatedData.callToAction || '',
      hashtags: generatedData.hashtags || [],
      tone,
      rawResponse: generatedData
    });

    setIsSaved(true);
    if (onHistoryUpdate) onHistoryUpdate();
    showToast('Saved to your campaign history!', 'success');
  };

  const handleConvertToPoster = () => {
    if (!generatedData) return;
    const effectiveTopic = topic === 'Custom Topic' ? customTopic : topic;
    if (setPosterPresetData) {
      setPosterPresetData({
        headline: (generatedData.title || effectiveTopic).replace(/^.*:\s*/, ''),
        subheadline: generatedData.shortDescription || '',
        actionPoints: generatedData.actionPoints ? generatedData.actionPoints.slice(0, 4) : [],
        ctaText: generatedData.callToAction ? generatedData.callToAction.slice(0, 32) : '#ActOnClimate',
        badgeText: `SDG: ${effectiveTopic}`,
        organizer: 'EcoGen AI Campaign',
        iconType: effectiveTopic.toLowerCase().includes('water') ? 'Droplets' : effectiveTopic.toLowerCase().includes('plastic') ? 'Waves' : effectiveTopic.toLowerCase().includes('energy') ? 'Sun' : 'Leaf'
      });
    }
    setActivePage('poster-gen');

  };

  return (
    <div className="space-y-8 pb-10">
      {/* Page Heading */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 border border-eco-500/30 text-eco-400 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Generative AI Content Suite</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
          Environmental Content Generator
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Select your environmental topic, target audience, preferred language, format, and tone to synthesize customized educational & awareness material.
        </p>
      </div>

      {/* Main Form + Output Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form Controls (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleGenerate} className="glass-card p-6 border-eco-500/20 space-y-5">
            
            {/* 1. Environmental Topic */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                1. Environmental Topic
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="glass-input w-full text-xs font-medium cursor-pointer"
              >
                {topicOptions.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#090c10] text-slate-100">
                    {opt}
                  </option>
                ))}
              </select>

              {/* Custom Topic Input if selected */}
              {topic === 'Custom Topic' && (
                <div className="mt-2.5 animate-fade-in">
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="Type your custom environmental theme..."
                    className="glass-input w-full text-xs"
                    autoFocus
                  />
                </div>
              )}
            </div>

            {/* 2. Target Audience */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-eco-400" />
                <span>2. Target Audience</span>
              </label>
              <select
                aria-label="Target audience"
                aria-describedby="audience-guidance"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                className="glass-input w-full text-xs font-medium cursor-pointer"
              >
                {audienceOptions.map((aud) => (
                  <option key={aud} value={aud} className="bg-[#090c10] text-slate-100">
                    {aud}
                  </option>
                ))}
              </select>
              <p id="audience-guidance" className="mt-2 text-xs leading-relaxed text-slate-400" aria-live="polite">{getAudienceProfile(targetAudience).summary}</p>
            </div>

            {/* 3. Language Selector */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>3. Language</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {languageOptions.map((lang) => (
                  <button
                    key={lang.label}
                    type="button"
                    onClick={() => setLanguage(lang.label)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
                      language === lang.label
                        ? 'bg-[#131923] border-eco-500 text-eco-300 shadow-sm'
                        : 'bg-[#080b0f] border-[#161d28] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="block font-semibold">{lang.label}</span>
                    <span className="block text-[10px] text-slate-500">{lang.native}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Content Type */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
                <ListFilter className="w-3.5 h-3.5 text-teal-400" />
                <span>4. Content Type</span>
              </label>
              <div className="space-y-1.5">
                {contentTypeOptions.map((ct) => {
                  const isSelected = contentType === ct.label;
                  return (
                    <button
                      key={ct.label}
                      type="button"
                      onClick={() => setContentType(ct.label)}
                      className={`w-full p-2.5 rounded-xl text-left border transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-eco-950/80 border-eco-500 text-eco-300'
                          : 'bg-[#080b0f] border-[#161d28] text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      <div>
                        <span className="text-xs font-bold block">{ct.label}</span>
                        <span className="text-[10px] text-slate-400">{ct.desc}</span>
                      </div>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-eco-400 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Tone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                5. Tone of Communication
              </label>
              <div className="grid grid-cols-2 gap-2">
                {toneOptions.map((t) => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => setTone(t.label)}
                    className={`p-2 rounded-xl text-left border transition-all ${
                      tone === t.label
                        ? 'bg-[#131924] border-eco-500 text-eco-300'
                        : 'bg-[#080a0e] border-[#161d28] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{t.label}</span>
                    <span className="text-[10px] text-slate-500 block">{t.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit CTA Button */}
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-primary w-full text-sm font-bold shadow-xl !py-3.5 mt-2"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Generating with AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate with AI</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Right Output Studio (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6 border-eco-500/20 min-h-[580px] flex flex-col justify-between">
            
            {/* Output Header Toolbar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#171e2a]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-eco-400 animate-pulse" />
                <h3 className="font-display font-bold text-white text-base">
                  {generatedData ? 'Generated Awareness Package' : 'AI Output Canvas'}
                </h3>
              </div>

              {generatedData && !isGenerating && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyFullOutput}
                    className="btn-secondary !py-1.5 !px-3 text-xs"
                    title="Copy full campaign text"
                  >
                    {copiedSection === 'Full Campaign' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedSection === 'Full Campaign' ? 'Copied' : 'Copy All'}</span>
                  </button>

                  <button
                    onClick={handleSaveToHistory}
                    disabled={isSaved}
                    className={`btn-secondary !py-1.5 !px-3 text-xs ${
                      isSaved ? 'text-emerald-400 border-emerald-500/50' : ''
                    }`}
                    title="Save to History"
                  >
                    {isSaved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Error State */}
            {error && (
              <div className="my-6 p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 flex items-start gap-3 animate-fade-in">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold">Generation Failed</h4>
                  <p className="text-xs text-rose-300">{error}</p>
                  <button
                    onClick={handleGenerate}
                    className="mt-2 text-xs font-semibold text-rose-300 hover:text-white underline inline-flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Try again</span>
                  </button>
                </div>
              </div>
            )}

            {/* Loading State */}
            {isGenerating && (
              <div className="my-auto py-16 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-eco-500/20 border-t-eco-400 animate-spin" />
                  <Sparkles className="w-6 h-6 text-eco-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div className="space-y-1.5 max-w-sm">
                  <h4 className="font-display font-bold text-white text-base">
                    EcoGen AI is synthesizing content...
                  </h4>
                  <p className="text-xs text-slate-400">
                    Applying {tone.toLowerCase()} tone for {targetAudience.toLowerCase()} in {language}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-[11px] text-eco-400 bg-eco-950/60 px-3 py-1 rounded-full border border-eco-500/30">
                  <span className="w-2 h-2 rounded-full bg-eco-400 animate-ping" />
                  <span>Structuring Key Facts & Action Checklist</span>
                </div>
              </div>
            )}

            {/* Content Output Body */}
            {!isGenerating && generatedData && (
              <div className="content-result my-4">
                
                {/* 1. Title & Short Description */}
                <div className="result-hero">
                  <img className="result-cover" src={(LEARN_VISUALS[generatedData.metadata?.topic || topic] || LEARN_VISUALS.Forests).main.src} alt="" />
                  <div className="result-hero-content">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-eco-500/20 text-eco-300 border border-eco-500/30">
                        {generatedData.metadata?.contentType || contentType} • {generatedData.metadata?.language || language}
                      </span>
                      {generatedData.metadata?.source && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{generatedData.metadata.source}</span>
                        </span>
                      )}
                    </div>
                    <button
                      onClick={() => handleCopyText(generatedData.title, 'Title')}
                      className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
                      title="Copy title"
                    >
                      {copiedSection === 'Title' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <h2 className="text-lg sm:text-xl font-display font-bold text-white leading-snug">
                    {generatedData.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                    "{generatedData.shortDescription}"
                  </p>
                </div>

                </div>
                {/* 2. Main Awareness Content */}
                <div className="result-section result-body">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5 uppercase tracking-wider">
                      <BookOpen className="w-3.5 h-3.5 text-eco-400" />
                      <span>Main Awareness Content</span>
                    </span>
                    <button
                      onClick={() => handleCopyText(generatedData.mainContent, 'Main Content')}
                      className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
                      title="Copy main content"
                    >
                      {copiedSection === 'Main Content' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans">
                    {generatedData.mainContent}
                  </div>
                </div>

                {/* 3. Key Facts */}
                {generatedData.keyFacts && generatedData.keyFacts.length > 0 && (
                  <div className="result-section result-facts">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                        <Lightbulb className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Key Facts & Impact Data</span>
                      </span>
                      <button
                        onClick={() => handleCopyText(generatedData.keyFacts.join('\n'), 'Key Facts')}
                        className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
                        title="Copy key facts"
                      >
                        {copiedSection === 'Key Facts' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <ul className="space-y-1.5 pt-1">
                      {generatedData.keyFacts.map((fact, idx) => (
                        <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* 4. Action Points */}
                {generatedData.actionPoints && generatedData.actionPoints.length > 0 && (
                  <div className="result-section result-actions">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-teal-300 flex items-center gap-1.5 uppercase tracking-wider">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                        <span>Action Points for {targetAudience}</span>
                      </span>
                      <button
                        onClick={() => handleCopyText(generatedData.actionPoints.join('\n'), 'Action Points')}
                        className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
                        title="Copy action points"
                      >
                        {copiedSection === 'Action Points' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {generatedData.actionPoints.map((point, idx) => (
                        <div key={idx} className="p-2.5 rounded-xl bg-[#05070a] border border-[#121822] text-xs text-slate-300 flex items-start gap-2">
                          <span className="text-eco-400 font-bold">0{idx+1}.</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Call to Action Banner */}
                {generatedData.callToAction && (
                  <div className="result-section result-cta">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-eco-400 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>Official Call to Action</span>
                      </span>
                      <button
                        onClick={() => handleCopyText(generatedData.callToAction, 'Call to Action')}
                        className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5"
                      >
                        {copiedSection === 'Call to Action' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm font-semibold text-emerald-200">
                      "{generatedData.callToAction}"
                    </p>
                  </div>
                )}

                {/* 6. Hashtags */}
                {generatedData.hashtags && (
                  <div className="result-tags flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[11px] text-slate-400 mr-1 font-semibold">Hashtags:</span>
                    {generatedData.hashtags.map((tag, i) => (
                      <span 
                        key={i} 
                        onClick={() => handleCopyText(tag, `Hashtag ${tag}`)}
                        className="text-xs px-2.5 py-1 rounded-lg bg-[#0d1118] hover:bg-[#141a25] text-eco-400 border border-[#1a2231] cursor-pointer transition-colors"
                        title="Click to copy hashtag"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

              </div>
            )}

            {/* Empty Canvas State */}
            {!isGenerating && !generatedData && (
              <div className="my-auto py-16 flex flex-col items-center justify-center text-center space-y-4 p-8 border-2 border-dashed border-[#161c28] rounded-2xl bg-[#080a0e]/40">
                <div className="w-14 h-14 rounded-2xl bg-[#0f131b] flex items-center justify-center text-eco-400">
                  <Sparkles className="w-7 h-7" />
                </div>
                <div className="max-w-md">
                  <h4 className="font-display font-bold text-white text-lg">
                    Ready to Generate Environmental Content
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Configure your topic, target audience, language, content type, and tone on the left, then click <strong>"Generate with AI"</strong>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerate}
                  className="btn-outline text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Sample Campaign</span>
                </button>
              </div>
            )}

            {/* Bottom Actions: Convert to Poster */}
            {generatedData && !isGenerating && (
              <div className="pt-4 border-t border-[#171e2a] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Ready to export or design into a visual awareness poster</span>
                </div>

                <button
                  onClick={handleConvertToPoster}
                  className="btn-secondary !bg-gradient-to-r !from-teal-950 !to-emerald-950 hover:!border-teal-400 text-teal-300 text-xs font-semibold w-full sm:w-auto"
                >
                  <ImageIcon className="w-4 h-4 text-teal-400" />
                  <span>Design Poster from This</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );
};
