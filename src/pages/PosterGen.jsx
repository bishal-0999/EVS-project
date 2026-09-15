import React, { useState, useRef, useEffect } from 'react';
import { 
  Download, Image as ImageIcon, Sparkles, BookmarkPlus, 
  RotateCcw, LayoutTemplate, Palette, Type, Layers, Check, 
  Share2, ZoomIn, CheckCircle2, ShieldAlert, AlignLeft,
  AlignCenter, AlignRight, FileText, Plus, Trash2, Sliders
} from 'lucide-react';
import { PosterCanvas } from '../components/PosterCanvas';
import { POSTER_TEMPLATES, THEME_BACKGROUNDS } from '../data/mockTemplates';
import { downloadPosterImage, downloadPosterPDF } from '../utils/exportPoster';
import { saveHistoryItem } from '../utils/storage';
import confetti from 'canvas-confetti';

export const PosterGen = ({ 
  presetData = null, 
  showToast,
  onHistoryUpdate 
}) => {
  const posterRef = useRef(null);

  // Core Poster State
  const [selectedTemplateId, setSelectedTemplateId] = useState('plastic-pollution');
  const [headline, setHeadline] = useState('Beat Plastic Pollution');
  const [subheadline, setSubheadline] = useState('Over 8 million tons of non-biodegradable plastics flood our oceans annually, threatening marine life and contaminating food chains.');
  const [actionPoints, setActionPoints] = useState([
    'Refuse single-use plastic bags, cups, and disposable cutlery',
    'Carry reusable water bottles and steel lunch containers daily',
    'Participate in local campus and riverbank cleanup drives'
  ]);
  const [ctaText, setCtaText] = useState('Say NO to Single-Use Plastic');
  const [badgeText, setBadgeText] = useState('SDG 14: Life Below Water');
  const [organizer, setOrganizer] = useState('EcoGen Ocean Guardians');
  
  // Styling Controls
  const [aspectRatio, setAspectRatio] = useState('square');
  const [bgColor, setBgColor] = useState('from-cyan-950 via-blue-950 to-slate-950');
  const [accentColor, setAccentColor] = useState('#38bdf8');
  const [iconType, setIconType] = useState('Waves');
  const [fontStyle, setFontStyle] = useState('display');
  const [fontSize, setFontSize] = useState('large'); // 'small', 'medium', 'large', 'xl'
  const [textAlign, setTextAlign] = useState('left'); // 'left', 'center', 'right'

  // UI state
  const [activeTab, setActiveTab] = useState('templates'); // 'templates', 'content', 'style'
  const [isExportingPNG, setIsExportingPNG] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Apply preset data passed from ContentGen if available
  useEffect(() => {
    if (presetData) {
      if (presetData.headline) setHeadline(presetData.headline);
      if (presetData.subheadline) setSubheadline(presetData.subheadline);
      if (presetData.ctaText) setCtaText(presetData.ctaText);
      if (presetData.badgeText) setBadgeText(presetData.badgeText);
      if (presetData.organizer) setOrganizer(presetData.organizer);
      if (presetData.iconType) setIconType(presetData.iconType);
      if (presetData.bgColor) setBgColor(presetData.bgColor);
      if (presetData.accentColor) setAccentColor(presetData.accentColor);
      if (Array.isArray(presetData.actionPoints) && presetData.actionPoints.length > 0) {
        setActionPoints(presetData.actionPoints.slice(0, 4));
      }
      setIsSaved(false);
      showToast('Loaded campaign content into Poster Studio!', 'info');
    }
  }, [presetData]);

  // Apply Pre-built Template
  const handleApplyTemplate = (tmpl) => {
    setSelectedTemplateId(tmpl.id);
    setHeadline(tmpl.headline);
    setSubheadline(tmpl.subheadline);
    setActionPoints(tmpl.actionPoints ? [...tmpl.actionPoints] : []);
    setCtaText(tmpl.ctaText);
    setBadgeText(tmpl.badgeText);
    setOrganizer(tmpl.organizer);
    setBgColor(tmpl.bgColor);
    setAccentColor(tmpl.accentColor);
    setIconType(tmpl.iconType || 'Leaf');
    setFontStyle(tmpl.fontStyle || 'display');
    setFontSize(tmpl.fontSize || 'large');
    setTextAlign(tmpl.textAlign || 'left');
    setAspectRatio(tmpl.aspectRatio || 'square');
    setIsSaved(false);
    showToast(`Applied template: "${tmpl.name}"`, 'success');
  };

  // Action Points Management
  const handleAddActionPoint = () => {
    if (actionPoints.length >= 4) {
      showToast('Maximum 4 action points recommended for visual clarity.', 'info');
      return;
    }
    setActionPoints([...actionPoints, 'New actionable environmental step']);
    setIsSaved(false);
  };

  const handleUpdateActionPoint = (index, value) => {
    const updated = [...actionPoints];
    updated[index] = value;
    setActionPoints(updated);
    setIsSaved(false);
  };

  const handleRemoveActionPoint = (index) => {
    if (actionPoints.length <= 1) {
      showToast('At least 1 action point is recommended.', 'info');
      return;
    }
    const updated = actionPoints.filter((_, i) => i !== index);
    setActionPoints(updated);
    setIsSaved(false);
  };

  // Export as PNG
  const handleExportPNG = async () => {
    setIsExportingPNG(true);
    try {
      await downloadPosterImage(posterRef, headline || 'ecogen-poster', 'png');
      try {
        confetti({ particleCount: 45, spread: 65, origin: { y: 0.7 } });
      } catch (e) {}
      showToast('Poster exported successfully as high-resolution PNG!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to export PNG. Please try again.', 'error');
    } finally {
      setIsExportingPNG(false);
    }
  };

  // Export as PDF
  const handleExportPDF = async () => {
    setIsExportingPDF(true);
    try {
      await downloadPosterPDF(posterRef, headline || 'ecogen-poster');
      try {
        confetti({ particleCount: 45, spread: 65, origin: { y: 0.7 } });
      } catch (e) {}
      showToast('Poster exported successfully as A4 PDF Document!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to export PDF. Please try again.', 'error');
    } finally {
      setIsExportingPDF(false);
    }
  };

  // Save to History
  const handleSavePoster = () => {
    if (isSaved) return;

    const posterPayload = {
      headline,
      subheadline,
      actionPoints,
      ctaText,
      badgeText,
      organizer,
      aspectRatio,
      bgColor,
      accentColor,
      iconType,
      fontStyle,
      fontSize,
      textAlign
    };

    const effectiveTopic = badgeText ? badgeText.replace(/^SDG\s*[\d\w]*:\s*/i, '') : headline || 'Environmental Action';

    saveHistoryItem({
      topic: effectiveTopic,
      audience: 'General Public',
      language: 'English',
      contentType: 'Visual Poster',
      type: 'poster',
      generatedDate: new Date().toISOString(),
      title: headline || 'Visual Environmental Poster',
      content: `${headline}\n${subheadline || ''}\n${(actionPoints || []).join('\n')}\n${ctaText || ''}`,
      previewData: posterPayload,
      actionPoints: actionPoints || [],
      callToAction: ctaText || '',
      hashtags: [ctaText, '#EcoGenPoster', badgeText].filter(Boolean),
      tags: [ctaText, '#EcoGenPoster', badgeText].filter(Boolean)
    });

    setIsSaved(true);
    if (onHistoryUpdate) onHistoryUpdate();
    showToast('Poster saved to your campaign archive!', 'success');
  };

  const iconsList = ['Waves', 'TreePine', 'Sun', 'Droplets', 'Flame', 'Cpu', 'Globe', 'Zap', 'Wind', 'Leaf', 'Fish', 'Recycle'];

  const aspectRatios = [
    { id: 'square', label: '1:1 Square', desc: 'Instagram / Feed' },
    { id: 'story', label: '9:16 Story', desc: 'Reels / Stories' },
    { id: 'banner', label: '16:9 Banner', desc: 'Headers / Web' },
  ];

  const fontSizes = [
    { id: 'small', label: 'S (Compact)' },
    { id: 'medium', label: 'M (Standard)' },
    { id: 'large', label: 'L (Bold)' },
    { id: 'xl', label: 'XL (Ultra)' }
  ];

  return (
    <div className="space-y-8 pb-10">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-300 text-xs font-semibold uppercase tracking-wider">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Visual Poster Studio</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
            Environmental Poster Generator
          </h1>
          <p className="text-slate-400 text-sm">
            Create stunning, high-impact awareness posters with custom nature themes, typography scaling, action points, and lossless PNG/PDF export.
          </p>
        </div>

        {/* Action Buttons Header */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSavePoster}
            disabled={isSaved}
            className={`btn-secondary text-xs !py-2.5 ${isSaved ? 'text-emerald-400 border-emerald-500/50' : ''}`}
            title="Save to local campaign archive"
          >
            {isSaved ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <BookmarkPlus className="w-4 h-4" />}
            <span>{isSaved ? 'Saved' : 'Save Poster'}</span>
          </button>

          <button
            onClick={handleExportPNG}
            disabled={isExportingPNG}
            className="btn-primary text-xs !py-2.5 shadow-lg shadow-emerald-500/20"
          >
            {isExportingPNG ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                <span>Exporting PNG...</span>
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </>
            )}
          </button>

          <button
            onClick={handleExportPDF}
            disabled={isExportingPDF}
            className="btn-secondary text-xs !py-2.5 text-cyan-300 border-cyan-500/30 hover:border-cyan-400"
          >
            {isExportingPDF ? (
              <>
                <div className="w-3.5 h-3.5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
                <span>Generating PDF...</span>
              </>
            ) : (
              <>
                <FileText className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Control Panel (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 border-eco-500/20 space-y-5">
            
            {/* Tab Navigation */}
            <div className="flex rounded-xl bg-[#09130e] p-1 border border-[#1b3124]">
              <button
                type="button"
                onClick={() => setActiveTab('templates')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'templates'
                    ? 'bg-eco-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LayoutTemplate className="w-3.5 h-3.5" />
                <span>Templates</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('content')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'content'
                    ? 'bg-eco-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                <span>Text & Actions</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('style')}
                className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                  activeTab === 'style'
                    ? 'bg-eco-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Design & Font</span>
              </button>
            </div>

            {/* TAB 1: TEMPLATE SELECTOR */}
            {activeTab === 'templates' && (
              <div className="space-y-4">
                <div className="text-xs text-slate-300 font-semibold flex items-center justify-between">
                  <span>Select Environmental Template:</span>
                  <span className="text-[10px] text-eco-400">4 Core Presets + Clean Energy</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[500px] overflow-y-auto pr-1">
                  {POSTER_TEMPLATES.map((tmpl) => {
                    const isSelected = selectedTemplateId === tmpl.id;
                    return (
                      <div
                        key={tmpl.id}
                        onClick={() => handleApplyTemplate(tmpl)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all space-y-2 group ${
                          isSelected
                            ? 'bg-[#14281f] border-eco-500 shadow-md'
                            : 'bg-[#0c1812] border-[#1e3b2a] hover:border-slate-500 hover:bg-[#102219]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-eco-500/10 text-eco-400 border border-eco-500/20">
                            {tmpl.category}
                          </span>
                          <span 
                            className="w-3 h-3 rounded-full shadow" 
                            style={{ backgroundColor: tmpl.accentColor }} 
                          />
                        </div>
                        <h4 className="text-xs font-bold text-slate-100 group-hover:text-eco-300">
                          {tmpl.name}
                        </h4>
                        <p className="text-[11px] text-slate-400 line-clamp-2">
                          "{tmpl.headline}"
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: TEXT, ACTION POINTS & CALL TO ACTION */}
            {activeTab === 'content' && (
              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                
                {/* Badge text */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    SDG Goal / Category Badge
                  </label>
                  <input
                    type="text"
                    value={badgeText}
                    onChange={(e) => { setBadgeText(e.target.value); setIsSaved(false); }}
                    placeholder="e.g. SDG 14: Life Below Water"
                    className="glass-input w-full text-xs"
                  />
                </div>

                {/* Title / Headline */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Environmental Headline
                  </label>
                  <input
                    type="text"
                    value={headline}
                    onChange={(e) => { setHeadline(e.target.value); setIsSaved(false); }}
                    placeholder="Catchy campaign title..."
                    className="glass-input w-full text-sm font-semibold"
                  />
                </div>

                {/* Subtitle / Short Message */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                    Short Message / Subtitle
                  </label>
                  <textarea
                    value={subheadline}
                    onChange={(e) => { setSubheadline(e.target.value); setIsSaved(false); }}
                    rows={2}
                    placeholder="Short awareness summary..."
                    className="glass-input w-full text-xs resize-none"
                  />
                </div>

                {/* 2-4 Action Points List */}
                <div className="space-y-2 pt-1 border-t border-[#1a3124]">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Action Points ({actionPoints.length}/4)
                    </label>
                    <button
                      type="button"
                      onClick={handleAddActionPoint}
                      disabled={actionPoints.length >= 4}
                      className="text-[11px] font-semibold text-eco-400 hover:text-eco-300 flex items-center gap-1 disabled:opacity-40"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Add Point</span>
                    </button>
                  </div>

                  <div className="space-y-2">
                    {actionPoints.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-eco-400 w-4 text-center">
                          {idx + 1}.
                        </span>
                        <input
                          type="text"
                          value={point}
                          onChange={(e) => handleUpdateActionPoint(idx, e.target.value)}
                          placeholder={`Action point ${idx + 1}...`}
                          className="glass-input flex-1 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveActionPoint(idx)}
                          className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg hover:bg-rose-950/40 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA & Organizer */}
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#1a3124]">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Call To Action Tag
                    </label>
                    <input
                      type="text"
                      value={ctaText}
                      onChange={(e) => { setCtaText(e.target.value); setIsSaved(false); }}
                      placeholder="e.g. #PlasticFreeFuture"
                      className="glass-input w-full text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-1">
                      Organizer / College Cell
                    </label>
                    <input
                      type="text"
                      value={organizer}
                      onChange={(e) => { setOrganizer(e.target.value); setIsSaved(false); }}
                      placeholder="Eco Awareness Club"
                      className="glass-input w-full text-xs"
                    />
                  </div>
                </div>

              </div>
            )}

            {/* TAB 3: DESIGN, FONT SIZE & TEXT ALIGNMENT */}
            {activeTab === 'style' && (
              <div className="space-y-5 max-h-[520px] overflow-y-auto pr-1">
                
                {/* Font Size Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Headline Font Size
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {fontSizes.map((fs) => (
                      <button
                        key={fs.id}
                        type="button"
                        onClick={() => { setFontSize(fs.id); setIsSaved(false); }}
                        className={`p-2 rounded-xl text-xs font-semibold border text-center transition-all ${
                          fontSize === fs.id
                            ? 'bg-eco-950 border-eco-500 text-eco-300 shadow-sm'
                            : 'bg-[#0b1410] border-[#1d3326] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        {fs.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Text Alignment Selector */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Text Alignment
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'left', label: 'Left', icon: AlignLeft },
                      { id: 'center', label: 'Center', icon: AlignCenter },
                      { id: 'right', label: 'Right', icon: AlignRight },
                    ].map((align) => {
                      const Icon = align.icon;
                      return (
                        <button
                          key={align.id}
                          type="button"
                          onClick={() => { setTextAlign(align.id); setIsSaved(false); }}
                          className={`p-2 rounded-xl text-xs font-medium border flex items-center justify-center gap-1.5 transition-all ${
                            textAlign === align.id
                              ? 'bg-eco-950 border-eco-500 text-eco-300 shadow-sm'
                              : 'bg-[#0b1410] border-[#1d3326] text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{align.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Aspect Ratio */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Aspect Ratio Dimensions
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {aspectRatios.map((ar) => (
                      <button
                        key={ar.id}
                        type="button"
                        onClick={() => setAspectRatio(ar.id)}
                        className={`p-2 rounded-xl text-center border transition-all ${
                          aspectRatio === ar.id
                            ? 'bg-eco-950 border-eco-500 text-eco-300 shadow-sm'
                            : 'bg-[#0b1410] border-[#1d3326] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span className="text-xs font-bold block">{ar.label.split(' ')[0]}</span>
                        <span className="text-[10px] text-slate-400 block">{ar.desc.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nature Background Gradients */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Nature Theme Palette
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {THEME_BACKGROUNDS.map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => {
                          setBgColor(theme.class);
                          setAccentColor(theme.accent);
                          setIsSaved(false);
                        }}
                        className={`p-2 rounded-xl text-xs font-medium border flex items-center gap-2 transition-all ${
                          bgColor === theme.class
                            ? 'border-eco-400 bg-[#16291f] text-white'
                            : 'border-[#1b3124] bg-[#0c1611] text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <span 
                          className="w-3 h-3 rounded-full shrink-0 shadow"
                          style={{ backgroundColor: theme.accent }}
                        />
                        <span className="truncate">{theme.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nature Icon Picker */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                    Nature Graphic Icon
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {iconsList.map((ic) => (
                      <button
                        key={ic}
                        type="button"
                        onClick={() => { setIconType(ic); setIsSaved(false); }}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          iconType === ic
                            ? 'bg-eco-500 text-slate-950 font-bold border-eco-400'
                            : 'bg-[#0d1712] text-slate-300 border-[#1c3527] hover:border-slate-500'
                        }`}
                      >
                        {ic}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            )}

          </div>
        </div>

        {/* Right Live Preview Canvas Area (7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-card p-6 border-eco-500/20 flex flex-col items-center justify-between min-h-[620px] bg-[#08100c]/70">
            
            {/* Top Preview Bar */}
            <div className="w-full flex items-center justify-between pb-4 mb-2 border-b border-[#1c3326]">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Live Poster Preview
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>Align: <strong className="text-slate-200 capitalize">{textAlign}</strong></span>
                <span>Size: <strong className="text-slate-200 capitalize">{fontSize}</strong></span>
                <span>Format: <strong className="text-emerald-300 capitalize">{aspectRatio}</strong></span>
              </div>
            </div>

            {/* Poster Canvas Component */}
            <div className="w-full flex items-center justify-center py-2 overflow-hidden">
              <PosterCanvas
                ref={posterRef}
                data={{
                  headline,
                  subheadline,
                  actionPoints,
                  ctaText,
                  badgeText,
                  organizer,
                  aspectRatio,
                  bgColor,
                  accentColor,
                  iconType,
                  fontStyle,
                  fontSize,
                  textAlign
                }}
              />
            </div>

            {/* Bottom Export Bar */}
            <div className="w-full pt-4 mt-auto border-t border-[#1c3326] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Client-side 2.5x DPI Rasterization (No external API needed)</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportPNG}
                  disabled={isExportingPNG}
                  className="btn-primary text-xs !py-2 !px-3.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PNG</span>
                </button>

                <button
                  onClick={handleExportPDF}
                  disabled={isExportingPDF}
                  className="btn-secondary text-xs !py-2 !px-3.5 text-cyan-300 border-cyan-500/30"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
