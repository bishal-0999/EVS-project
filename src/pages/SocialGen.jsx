import { SOCIAL_AUDIENCES, normalizeSocialAudience } from '../../shared/socialAudiences';
import { getAudienceProfile } from '../../shared/audienceProfiles';
import React, { useState, useEffect } from 'react';
import { 
  Share2, Sparkles, Copy, Check, RefreshCw, BookmarkPlus, 
  ArrowRight, MessageSquare, Send, Globe, Users, Sliders,
  CheckCircle2, AlertCircle, Image as ImageIcon, Heart, 
  MessageCircle, Repeat, SendHorizontal
} from 'lucide-react';
import { requestGenerateSocialContent } from '../services/apiService';
import { saveHistoryItem } from '../utils/storage';
import { TOPIC_SUGGESTIONS } from '../data/mockTemplates';
import confetti from 'canvas-confetti';

export const SocialGen = ({ 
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
  const [tone, setTone] = useState('Motivational');

  // Platform state
  const [activePlatform, setActivePlatform] = useState('instagram'); // 'instagram', 'linkedin', 'x', 'whatsapp'
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [platformsData, setPlatformsData] = useState(null);
  const [sourceInfo, setSourceInfo] = useState(null);
  const [copiedKey, setCopiedKey] = useState(null);
  const [savedPlatforms, setSavedPlatforms] = useState({});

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

  const audienceOptions = SOCIAL_AUDIENCES;

  const languageOptions = [
    { label: 'English', native: 'English' },
    { label: 'Hindi', native: 'हिंदी' },
    { label: 'Kannada', native: 'ಕನ್ನಡ' },
    { label: 'Telugu', native: 'తెలుగు' },
    { label: 'Tamil', native: 'தமிழ்' },
    { label: 'Assamese', native: 'অসমীয়া' }
  ];

  const toneOptions = [
    { label: 'Motivational', desc: 'Inspiring & action-driven' },
    { label: 'Educational', desc: 'Scientific & insightful' },
    { label: 'Informative', desc: 'Data-centric & analytical' },
    { label: 'Simple', desc: 'Easy & accessible' }
  ];

  // Auto handle topic & presets when redirected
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
      if (presetData.audience) setTargetAudience(normalizeSocialAudience(presetData.audience));
      if (presetData.language) setLanguage(presetData.language);
      if (presetData.tone) setTone(presetData.tone);
      if (presetData.platforms && SOCIAL_AUDIENCES.includes(presetData.audience)) {
        setPlatformsData(presetData.platforms);
      } else {
        setPlatformsData(null);
        setSavedPlatforms({});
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

  const handleGenerateSocial = async (e) => {
    if (e) e.preventDefault();
    setError(null);

    const effectiveTopic = topic === 'Custom Topic' ? customTopic.trim() : topic;
    if (!effectiveTopic) {
      setError('Please specify an environmental topic.');
      showToast('Please specify a topic.', 'error');
      return;
    }

    setIsGenerating(true);

    try {
      const response = await requestGenerateSocialContent({
        topic: effectiveTopic,
        audience: targetAudience,
        language,
        tone
      });

      if (response && response.platforms) {
        setPlatformsData(response.platforms);
        setSourceInfo(response.source || 'Google Gemini AI');
        setSavedPlatforms({});

        // Auto-save master social package to localStorage
        try {
          const sampleCaption = response.platforms.instagram?.caption || response.platforms.linkedin?.caption || '';
          const allHashtags = Object.values(response.platforms)
            .flatMap(p => p.hashtags || [])
            .filter((v, i, a) => a.indexOf(v) === i);

          saveHistoryItem({
            topic: effectiveTopic,
            audience: targetAudience,
            language,
            contentType: 'Social Media Post',
            type: 'social',
            generatedDate: new Date().toISOString(),
            title: `Social Media Kit: ${effectiveTopic}`,
            content: sampleCaption,
            hashtags: allHashtags,
            platforms: response.platforms,
            tone,
            rawResponse: response
          });
          if (onHistoryUpdate) onHistoryUpdate();
        } catch (saveErr) {
          console.warn('Social auto-save warning:', saveErr);
        }

        try {
          confetti({ particleCount: 45, spread: 65, origin: { y: 0.6 } });
        } catch (e) {}

        if (response.notice) {
          showToast(response.notice, 'info');
        } else {
          showToast('Generated 4 social campaigns & saved to History!', 'success');
        }
      } else {
        throw new Error('Failed to parse platform data.');
      }
    } catch (err) {
      console.error(err);
      setError(err.message || 'Error generating social media content.');
      showToast('Generation failed. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const currentPlatformContent = platformsData ? platformsData[activePlatform] : null;

  const handleCopyPlatformText = (platformKey) => {
    if (!platformsData || !platformsData[platformKey]) return;
    const item = platformsData[platformKey];

    let text = `${item.caption}\n\n`;
    if (item.shortMessage) text += `📌 Highlight: ${item.shortMessage}\n\n`;
    if (item.callToAction) text += `👉 ${item.callToAction}\n\n`;
    if (item.hashtags && item.hashtags.length > 0) text += `${item.hashtags.join(' ')}`;

    navigator.clipboard.writeText(text);
    setCopiedKey(platformKey);
    showToast(`Copied ${platformKey.toUpperCase()} content to clipboard!`, 'success');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSavePlatformToHistory = (platformKey) => {
    if (!platformsData || !platformsData[platformKey] || savedPlatforms[platformKey]) return;
    const item = platformsData[platformKey];
    const effectiveTopic = topic === 'Custom Topic' ? customTopic : topic;

    saveHistoryItem({
      topic: effectiveTopic,
      audience: targetAudience,
      language,
      contentType: 'Social Media Post',
      type: 'social',
      generatedDate: new Date().toISOString(),
      title: `${platformKey.toUpperCase()}: ${effectiveTopic}`,
      content: `${item.caption}\n\nCall to Action: ${item.callToAction || ''}`,
      callToAction: item.callToAction || '',
      shortDescription: item.shortMessage || '',
      hashtags: item.hashtags || [],
      tone,
      metadata: {
        platform: platformKey,
        targetAudience,
        language,
        tone
      }
    });

    setSavedPlatforms({ ...savedPlatforms, [platformKey]: true });
    if (onHistoryUpdate) onHistoryUpdate();
    showToast(`Saved ${platformKey.toUpperCase()} campaign to history!`, 'success');
  };

  const handleConvertToPoster = (platformKey) => {
    if (!platformsData || !platformsData[platformKey]) return;
    const item = platformsData[platformKey];
    const effectiveTopic = topic === 'Custom Topic' ? customTopic : topic;

    if (setPosterPresetData) {
      setPosterPresetData({
        headline: effectiveTopic,
        subheadline: item.shortMessage || item.caption.slice(0, 150),
        ctaText: item.callToAction ? item.callToAction.slice(0, 30) : '#ActOnClimate',
        badgeText: `SDG: ${effectiveTopic}`,
        organizer: 'EcoGen Social Advocacy',
        iconType: 'Sparkles'
      });
    }
    setActivePage('poster-gen');

  };

  const platformTabs = [
    { id: 'instagram', label: 'Instagram', icon: '📸', color: 'from-pink-500 to-rose-500', badge: 'Captions & Tags' },
    { id: 'linkedin', label: 'LinkedIn', icon: '💼', color: 'from-blue-600 to-cyan-600', badge: 'Professional' },
    { id: 'x', label: 'X (Twitter)', icon: '𝕏', color: 'from-slate-700 to-slate-900', badge: '280-Char Thread' },
    { id: 'whatsapp', label: 'WhatsApp', icon: '💬', color: 'from-emerald-500 to-green-600', badge: 'Broadcast' },
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Page Header */}
      <div className="max-w-3xl space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-400 text-xs font-semibold uppercase tracking-wider">
          <Share2 className="w-3.5 h-3.5" />
          <span>Multi-Platform Social Studio</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
          Social Media Content Generator
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Synthesize platform-tailored environmental captions, short messages, call-to-actions, and hashtags for Instagram, LinkedIn, X, and WhatsApp simultaneously.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form Controls (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <form onSubmit={handleGenerateSocial} className="glass-card p-6 border-eco-500/20 space-y-5">
            
            {/* 1. Topic */}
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

              {topic === 'Custom Topic' && (
                <div className="mt-2.5">
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => setCustomTopic(e.target.value)}
                    placeholder="Enter custom environmental topic..."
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
                disabled={isGenerating}
                onChange={(e) => {
                  setTargetAudience(e.target.value);
                  setPlatformsData(null);
                  setSourceInfo(null);
                  setSavedPlatforms({});
                }}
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
                    className={`px-2 py-2 rounded-xl text-xs font-medium border text-center transition-all ${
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

            {/* 4. Tone */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                4. Tone of Campaign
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

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isGenerating}
              className="btn-primary w-full text-sm font-bold shadow-xl !py-3.5"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Generating for 4 Platforms...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Multi-Platform Content</span>
                </>
              )}
            </button>

          </form>
        </div>

        {/* Right Output Area (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6 border-eco-500/20 min-h-[600px] flex flex-col justify-between">
            
            {/* Top Platform Switcher Tabs */}
            <div>
              <div className="flex flex-wrap items-center justify-between pb-3 border-b border-[#171e2a] gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-pink-400 animate-pulse" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Platform Output Studio
                  </span>
                </div>

                {sourceInfo && (
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-semibold">
                    ✨ {sourceInfo}
                  </span>
                )}
              </div>

              {/* Platform Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                {platformTabs.map((p) => {
                  const isSelected = activePlatform === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePlatform(p.id)}
                      className={`p-2.5 rounded-xl border transition-all text-left flex flex-col justify-between ${
                        isSelected
                          ? 'bg-[#121822] border-eco-400 text-white shadow-md'
                          : 'bg-[#080b0f] border-[#161d28] text-slate-400 hover:text-slate-200 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-base">{p.icon}</span>
                        {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-eco-400" />}
                      </div>
                      <span className="text-xs font-bold block mt-1.5">{p.label}</span>
                      <span className="text-[9px] text-slate-400">{p.badge}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Error state */}
            {error && (
              <div className="my-6 p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-200 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-sm font-bold">Generation Error</h4>
                  <p className="text-xs text-rose-300">{error}</p>
                </div>
              </div>
            )}

            {/* Loading State */}
            {isGenerating && (
              <div className="my-auto py-16 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full border-4 border-pink-500/20 border-t-pink-400 animate-spin" />
                <div className="space-y-1 max-w-sm">
                  <h4 className="font-display font-bold text-white text-base">
                    EcoGen AI is tailoring platform copy...
                  </h4>
                  <p className="text-xs text-slate-400">
                    Crafting Instagram hooks, LinkedIn insights, X tweets, and WhatsApp broadcasts in {language}
                  </p>
                </div>
              </div>
            )}

            {/* Platform Content Body */}
            {!isGenerating && currentPlatformContent && (
              <div className="my-4 space-y-5 animate-fade-in">
                
                {/* Platform Header & Actions */}
                <div className="flex items-center justify-between p-3 rounded-xl bg-[#080b0f] border border-[#161d29]">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {platformTabs.find(p => p.id === activePlatform)?.icon}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                        {platformTabs.find(p => p.id === activePlatform)?.label} Campaign
                      </h4>
                      <span className="text-[10px] text-slate-400">
                        Language: {language} • Audience: {targetAudience}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Copy Button */}
                    <button
                      type="button"
                      onClick={() => handleCopyPlatformText(activePlatform)}
                      className="btn-primary !py-1.5 !px-3 text-xs"
                      title="Copy formatted post to clipboard"
                    >
                      {copiedKey === activePlatform ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedKey === activePlatform ? 'Copied' : 'Copy to Clipboard'}</span>
                    </button>

                    {/* Regenerate Button */}
                    <button
                      type="button"
                      onClick={handleGenerateSocial}
                      className="btn-secondary !py-1.5 !px-3 text-xs text-slate-300 hover:text-white"
                      title="Regenerate all platform variations"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>Regenerate</span>
                    </button>

                    {/* Save to History */}
                    <button
                      type="button"
                      onClick={() => handleSavePlatformToHistory(activePlatform)}
                      disabled={savedPlatforms[activePlatform]}
                      className={`btn-secondary !py-1.5 !px-2.5 text-xs ${
                        savedPlatforms[activePlatform] ? 'text-emerald-400 border-emerald-500/50' : ''
                      }`}
                      title="Save to History"
                    >
                      {savedPlatforms[activePlatform] ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <BookmarkPlus className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                {/* 1. Main Caption Box */}
                <div className="p-4 rounded-2xl bg-[#05070a] border border-[#121720] space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wider">
                    <span>1. Main Caption / Post Text</span>
                    <span className="text-[10px] text-slate-500 font-normal">
                      {currentPlatformContent.caption.length} characters
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-200 whitespace-pre-wrap leading-relaxed font-sans bg-[#080b0f] p-3.5 rounded-xl border border-[#171f2b]">
                    {currentPlatformContent.caption}
                  </div>
                </div>

                {/* 2. Short Message / Hook */}
                {currentPlatformContent.shortMessage && (
                  <div className="p-3.5 rounded-xl bg-[#070a0e] border border-[#141b26] space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400">
                      2. Short Hook / Story Message
                    </span>
                    <p className="text-xs text-slate-200 italic">
                      "{currentPlatformContent.shortMessage}"
                    </p>
                  </div>
                )}

                {/* 3. Call To Action Prompt */}
                {currentPlatformContent.callToAction && (
                  <div className="p-3.5 rounded-xl bg-[#090c11] border border-eco-500/30 space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-eco-400">
                      3. Call to Action
                    </span>
                    <p className="text-xs font-semibold text-emerald-200">
                      👉 {currentPlatformContent.callToAction}
                    </p>
                  </div>
                )}

                {/* 4. Relevant Hashtags */}
                {currentPlatformContent.hashtags && currentPlatformContent.hashtags.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-bold text-slate-400">4. Relevant Hashtags:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {currentPlatformContent.hashtags.map((tag, idx) => (
                        <span
                          key={idx}
                          onClick={() => {
                            navigator.clipboard.writeText(tag);
                            showToast(`Copied hashtag ${tag}`, 'info');
                          }}
                          className="text-xs px-2.5 py-1 rounded-lg bg-[#0d1118] hover:bg-[#151b26] text-eco-400 border border-[#1a2231] cursor-pointer transition-colors"
                          title="Click to copy hashtag"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            )}

            {/* Empty Canvas State */}
            {!isGenerating && !platformsData && (
              <div className="my-auto py-16 flex flex-col items-center justify-center text-center space-y-4 p-8 border-2 border-dashed border-[#161c28] rounded-2xl bg-[#080a0e]/40">
                <div className="w-14 h-14 rounded-2xl bg-[#1a111a] flex items-center justify-center text-pink-400">
                  <Share2 className="w-7 h-7" />
                </div>
                <div className="max-w-md">
                  <h4 className="font-display font-bold text-white text-lg">
                    Generate Social Campaigns for All Channels
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">
                    Select your topic and language on the left to produce copy for Instagram, LinkedIn, X, and WhatsApp simultaneously.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleGenerateSocial}
                  className="btn-outline text-xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate Multi-Platform Sample</span>
                </button>
              </div>
            )}

            {/* Bottom Actions Bridge */}
            {platformsData && !isGenerating && (
              <div className="pt-4 border-t border-[#171e2a] flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Ready to post or convert into a visual awareness graphic</span>
                </div>

                <button
                  onClick={() => handleConvertToPoster(activePlatform)}
                  className="btn-secondary !bg-gradient-to-r !from-teal-950 !to-emerald-950 hover:!border-teal-400 text-teal-300 text-xs font-semibold w-full sm:w-auto"
                >
                  <ImageIcon className="w-4 h-4 text-teal-400" />
                  <span>Design Poster from this {activePlatform.toUpperCase()}</span>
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
