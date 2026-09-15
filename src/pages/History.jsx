import React, { useState, useMemo } from 'react';
import { 
  History as HistoryIcon, Search, Filter, Trash2, 
  Download, Copy, Check, Eye, RefreshCw, FileText, 
  Image as ImageIcon, Sparkles, ArrowRight, Users, 
  Globe, Calendar, Clock, Share2, Palette, X, 
  RotateCcw, SlidersHorizontal, BookOpen, HelpCircle, 
  Flame, MessageSquare, Lightbulb, CheckCircle2
} from 'lucide-react';
import { 
  getHistory, deleteHistoryItem, clearAllHistory, 
  exportHistoryJSON, resetToSampleData 
} from '../utils/storage';
import { PosterCanvas } from '../components/PosterCanvas';
import { Modal } from '../components/Modal';

export const History = ({ 
  setActivePage, 
  setPosterPresetData, 
  setContentPresetData, 
  setSocialPresetData, 
  showToast, 
  onHistoryUpdate 
}) => {
  const [items, setItems] = useState(() => getHistory());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContentType, setSelectedContentType] = useState('all');
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'oldest', 'title'
  
  // Modal state
  const [previewItem, setPreviewItem] = useState(null);
  const [modalActiveTab, setModalActiveTab] = useState('content'); // 'content', 'facts', 'poster', 'platforms'
  const [copiedId, setCopiedId] = useState(null);

  const refreshList = () => {
    const fresh = getHistory();
    setItems(fresh);
    if (onHistoryUpdate) onHistoryUpdate();
  };

  const handleDelete = (id, e) => {
    if (e) e.stopPropagation();
    const updated = deleteHistoryItem(id);
    setItems(updated);
    if (previewItem && previewItem.id === id) {
      setPreviewItem(null);
    }
    if (onHistoryUpdate) onHistoryUpdate();
    showToast('Campaign deleted from history.', 'info');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to permanently clear all generated content history?')) {
      const updated = clearAllHistory();
      setItems(updated);
      setPreviewItem(null);
      if (onHistoryUpdate) onHistoryUpdate();
      showToast('All history cleared.', 'info');
    }
  };

  const handleResetSample = () => {
    const seeded = resetToSampleData();
    setItems(seeded);
    if (onHistoryUpdate) onHistoryUpdate();
    showToast('Reset to default environmental campaigns.', 'success');
  };

  const handleCopyText = (text, id, e) => {
    if (e) e.stopPropagation();
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedId(id || 'modal');
    showToast('Copied content to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Reuse handler: loads item back into the appropriate generator
  const handleReuse = (item, e) => {
    if (e) e.stopPropagation();

    const isVisualPoster = item.type === 'poster' || item.contentType === 'Visual Poster';
    const isSocial = item.type === 'social' || item.contentType === 'Social Media Post';

    if (isVisualPoster) {
      if (setPosterPresetData) {
        setPosterPresetData(item.previewData || {
          headline: item.title,
          subheadline: item.shortDescription || item.content?.slice(0, 120),
          actionPoints: item.actionPoints || [],
          ctaText: item.callToAction || '#ActOnClimate',
          badgeText: `SDG: ${item.topic}`
        });
      }
      setActivePage('poster-gen');
    } else if (isSocial) {
      if (setSocialPresetData) {
        setSocialPresetData({
          topic: item.topic,
          audience: item.audience,
          language: item.language,
          tone: item.tone || 'Motivational',
          platforms: item.platforms || null
        });
      }
      setActivePage('social-gen');
    } else {
      // Content Generator (Articles, Educational Material, Poster Text, Tips)
      if (setContentPresetData) {
        setContentPresetData({
          topic: item.topic,
          audience: item.audience,
          language: item.language,
          contentType: item.contentType,
          tone: item.tone || 'Educational',
          title: item.title,
          content: item.content,
          shortDescription: item.shortDescription,
          keyFacts: item.keyFacts,
          actionPoints: item.actionPoints,
          callToAction: item.callToAction,
          hashtags: item.hashtags,
          rawResponse: item.rawResponse
        });
      }
      setActivePage('content-gen');
    }

    setPreviewItem(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Loaded "${item.title}" into generator!`, 'success');
  };

  // Create Poster handler: converts any item into a poster draft in PosterGen
  const handleCreatePoster = (item, e) => {
    if (e) e.stopPropagation();

    let points = [];
    if (Array.isArray(item.actionPoints) && item.actionPoints.length > 0) {
      points = item.actionPoints.slice(0, 4);
    } else if (Array.isArray(item.keyFacts) && item.keyFacts.length > 0) {
      points = item.keyFacts.slice(0, 3);
    } else {
      points = [
        `Protect our ${item.topic || 'planet'}`,
        'Adopt sustainable habits daily',
        'Inspire your community to act'
      ];
    }

    const effectiveHeadline = (item.title || item.topic || 'Take Action Today').replace(/^.*:\s*/, '');
    const effectiveSub = item.shortDescription || (item.content ? item.content.slice(0, 130) + '...' : 'Together we can create positive ecological impact.');
    const effectiveCta = item.callToAction || (item.hashtags?.[0] || '#EcoGenAction');

    if (setPosterPresetData) {
      setPosterPresetData({
        headline: effectiveHeadline,
        subheadline: effectiveSub,
        actionPoints: points,
        ctaText: effectiveCta.slice(0, 32),
        badgeText: `SDG: ${item.topic || 'Environment'}`,
        organizer: 'EcoGen Green Initiative',
        bgColor: item.previewData?.bgColor || 'from-emerald-950 via-green-900 to-[#061e12]',
        accentColor: item.previewData?.accentColor || '#4ade80',
        aspectRatio: item.previewData?.aspectRatio || 'square',
        iconType: item.previewData?.iconType || (
          item.topic?.toLowerCase().includes('water') ? 'Droplets' :
          item.topic?.toLowerCase().includes('plastic') ? 'Waves' :
          item.topic?.toLowerCase().includes('tree') || item.topic?.toLowerCase().includes('forest') ? 'TreePine' :
          item.topic?.toLowerCase().includes('energy') || item.topic?.toLowerCase().includes('sun') ? 'Sun' : 'Leaf'
        )
      });
    }

    setPreviewItem(null);
    setActivePage('poster-gen');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(`Created poster draft for "${effectiveHeadline}"!`, 'success');
  };

  // Clear all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedContentType('all');
    setSelectedAudience('all');
    setSelectedLanguage('all');
    setSortBy('newest');
  };

  const isFilteringActive = searchQuery !== '' || selectedContentType !== 'all' || selectedAudience !== 'all' || selectedLanguage !== 'all' || sortBy !== 'newest';

  // Filter and sort items
  const filteredItems = useMemo(() => {
    return items.filter(item => {
      // Content type filter
      if (selectedContentType !== 'all') {
        const typeMatch = 
          item.contentType?.toLowerCase() === selectedContentType.toLowerCase() ||
          item.type?.toLowerCase() === selectedContentType.toLowerCase();
        if (!typeMatch) return false;
      }

      // Audience filter
      if (selectedAudience !== 'all') {
        if (item.audience?.toLowerCase() !== selectedAudience.toLowerCase()) return false;
      }

      // Language filter
      if (selectedLanguage !== 'all') {
        if (item.language?.toLowerCase() !== selectedLanguage.toLowerCase()) return false;
      }

      // Search query filter (matches title, topic, audience, language, contentType, content, tags)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = item.title?.toLowerCase().includes(q);
        const matchesTopic = item.topic?.toLowerCase().includes(q);
        const matchesAudience = item.audience?.toLowerCase().includes(q);
        const matchesLanguage = item.language?.toLowerCase().includes(q);
        const matchesContentType = item.contentType?.toLowerCase().includes(q);
        const matchesContent = item.content?.toLowerCase().includes(q);
        const matchesTags = (item.hashtags || item.tags || []).some(t => t.toLowerCase().includes(q));

        if (!matchesTitle && !matchesTopic && !matchesAudience && !matchesLanguage && !matchesContentType && !matchesContent && !matchesTags) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'newest') {
        return new Date(b.generatedDate || b.date).getTime() - new Date(a.generatedDate || a.date).getTime();
      } else if (sortBy === 'oldest') {
        return new Date(a.generatedDate || a.date).getTime() - new Date(b.generatedDate || b.date).getTime();
      } else if (sortBy === 'title') {
        return (a.title || '').localeCompare(b.title || '');
      }
      return 0;
    });
  }, [items, searchQuery, selectedContentType, selectedAudience, selectedLanguage, sortBy]);

  const getItemIcon = (type, contentType) => {
    const t = (contentType || type || '').toLowerCase();
    if (t.includes('poster') || t === 'poster') return <ImageIcon className="w-4 h-4 text-emerald-400" />;
    if (t.includes('social')) return <Share2 className="w-4 h-4 text-cyan-400" />;
    if (t.includes('slogan') || t.includes('poster text')) return <Flame className="w-4 h-4 text-amber-400" />;
    if (t.includes('fact')) return <FileText className="w-4 h-4 text-teal-400" />;
    if (t.includes('tips')) return <Lightbulb className="w-4 h-4 text-yellow-400" />;
    if (t.includes('educational')) return <HelpCircle className="w-4 h-4 text-purple-400" />;
    return <BookOpen className="w-4 h-4 text-eco-400" />;
  };

  const formatDate = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (e) {
      return 'Recent';
    }
  };

  const formatTime = (dateStr) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (e) {
      return '';
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 border border-eco-500/30 text-eco-400 text-xs font-semibold uppercase tracking-wider">
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>Archive & Campaign Vault</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
            Generated Content History
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm max-w-2xl">
            Explore, filter, reuse, and convert all your environmental campaigns. Every item is automatically saved to browser <code className="text-eco-400 font-mono text-xs">localStorage</code>.
          </p>
        </div>

        {/* Global Toolbar Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportHistoryJSON}
            className="btn-secondary text-xs !py-2 !px-3"
            title="Export all data as JSON file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={handleResetSample}
            className="btn-secondary text-xs !py-2 !px-3 text-slate-300"
            title="Restore sample campaigns"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          {items.length > 0 && (
            <button
              onClick={handleClearAll}
              className="btn-secondary text-xs !py-2 !px-3 text-rose-400 hover:text-rose-300 hover:border-rose-500/40"
              title="Delete all records"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Search & Multi-Filter Control Panel */}
      <div className="glass-card p-5 border-[#1e382a] space-y-4 shadow-xl">
        {/* Row 1: Search Bar & Sort Dropdown */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
          {/* Real-time search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by topic, audience, language, title, keywords..."
              className="glass-input w-full pl-10 pr-9 text-xs sm:text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort By Dropdown */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-400 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="glass-input text-xs !py-2 !px-3 bg-[#0d1712]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Row 2: Filter Selectors (Content Type, Audience, Language) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-[#182c20]">
          {/* Content Type Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Content Type
            </label>
            <select
              value={selectedContentType}
              onChange={(e) => setSelectedContentType(e.target.value)}
              className="glass-input w-full text-xs bg-[#0c1611]"
            >
              <option value="all">All Content Types</option>
              <option value="Awareness Article">Awareness Article</option>
              <option value="Educational Material">Educational Material</option>
              <option value="Poster Text">Poster Text / Slogans</option>
              <option value="Social Media Post">Social Media Post</option>
              <option value="Environmental Tips">Environmental Tips</option>
              <option value="Visual Poster">Visual Poster</option>
            </select>
          </div>

          {/* Audience Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Target Audience
            </label>
            <select
              value={selectedAudience}
              onChange={(e) => setSelectedAudience(e.target.value)}
              className="glass-input w-full text-xs bg-[#0c1611]"
            >
              <option value="all">All Audiences</option>
              <option value="College Students">College Students</option>
              <option value="School Students">School Students</option>
              <option value="General Public">General Public</option>
              <option value="Farmers">Farmers</option>
              <option value="Working Professionals">Working Professionals</option>
              <option value="Children">Children</option>
            </select>
          </div>

          {/* Language Filter */}
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Language
            </label>
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="glass-input w-full text-xs bg-[#0c1611]"
            >
              <option value="all">All Languages</option>
              <option value="English">English</option>
              <option value="Hindi">Hindi (हिंदी)</option>
              <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
              <option value="Telugu">Telugu (తెలుగు)</option>
              <option value="Tamil">Tamil (தமிழ்)</option>
              <option value="Assamese">Assamese (অসমীয়া)</option>
            </select>
          </div>
        </div>

        {/* Filter Summary & Active Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-300">
              Showing {filteredItems.length} of {items.length} campaigns
            </span>
            {isFilteringActive && (
              <span className="px-2 py-0.5 rounded-full bg-eco-500/20 text-eco-400 border border-eco-500/30 text-[11px]">
                Filtered
              </span>
            )}
          </div>

          {isFilteringActive && (
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 text-xs text-eco-400 hover:text-eco-300 transition-colors font-medium cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-card p-12 text-center space-y-4 border-dashed border-[#1c3326]">
          <div className="w-16 h-16 rounded-2xl bg-[#112219] mx-auto flex items-center justify-center text-slate-500">
            <HistoryIcon className="w-8 h-8 text-eco-500/50" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-lg font-bold text-white">No Matching Campaigns Found</h3>
            <p className="text-xs text-slate-400">
              {isFilteringActive 
                ? 'Try clearing some search keywords or changing the filter criteria.' 
                : 'You have not generated any environmental campaigns yet.'}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            {isFilteringActive ? (
              <button
                onClick={handleResetFilters}
                className="btn-primary text-xs"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Filters</span>
              </button>
            ) : (
              <button
                onClick={() => setActivePage('content-gen')}
                className="btn-primary text-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Create Content Now</span>
              </button>
            )}
            <button
              onClick={handleResetSample}
              className="btn-secondary text-xs"
            >
              <span>Restore Demo Data</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                setPreviewItem(item);
                setModalActiveTab(item.type === 'poster' ? 'poster' : 'content');
              }}
              className="glass-card glass-card-hover p-5 cursor-pointer flex flex-col justify-between group border-[#1c3527] hover:border-eco-500/50 transition-all duration-300 relative"
            >
              {/* Top Section */}
              <div className="space-y-3">
                {/* Meta Header Row */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {/* Content Type Badge */}
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.8 rounded-md bg-[#14261d] border border-[#1e3c2c] text-[10px] font-bold uppercase tracking-wider text-eco-400">
                      {getItemIcon(item.type, item.contentType)}
                      <span>{item.contentType || item.type}</span>
                    </span>
                  </div>

                  {/* Date & Time */}
                  <div className="flex items-center gap-1 text-[11px] text-slate-400 shrink-0">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    <span>{formatDate(item.generatedDate || item.date)}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-base text-white group-hover:text-eco-300 transition-colors line-clamp-2 leading-snug">
                  {item.title}
                </h3>

                {/* Badges: Topic, Audience, Language */}
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  {/* Topic badge */}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#0e1c15] border border-[#1a3225] text-[11px] text-emerald-300 font-medium truncate max-w-[170px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    {item.topic}
                  </span>

                  {/* Audience badge */}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#101b22] border border-[#1b2f3d] text-[11px] text-cyan-300 font-medium">
                    <Users className="w-3 h-3 text-cyan-400" />
                    <span>{item.audience}</span>
                  </span>

                  {/* Language badge */}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#1d1828] border border-[#322649] text-[11px] text-purple-300 font-medium">
                    <Globe className="w-3 h-3 text-purple-400" />
                    <span>{item.language}</span>
                  </span>
                </div>

                {/* Visual / Text Body Preview */}
                {item.type === 'poster' && item.previewData ? (
                  <div className="overflow-hidden rounded-xl bg-black/40 border border-[#1b3124] p-1 pointer-events-none scale-95 transform origin-top shadow-inner">
                    <PosterCanvas data={item.previewData} className="!max-w-full" />
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed font-sans bg-[#09110d] p-3 rounded-xl border border-[#16271e]">
                      {item.content || item.shortDescription || 'Campaign details available.'}
                    </p>

                    {item.hashtags && item.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {item.hashtags.slice(0, 3).map((tag, idx) => (
                          <span key={idx} className="text-[10px] text-eco-400/80 font-mono">
                            {tag.startsWith('#') ? tag : `#${tag}`}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Bottom Actions Toolbar */}
              <div className="pt-3.5 mt-4 border-t border-[#182c20] flex items-center justify-between gap-2">
                {/* Left primary actions: Reuse & Create Poster */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => handleReuse(item, e)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#14261c] hover:bg-eco-500 hover:text-slate-950 text-eco-400 text-xs font-semibold transition-all border border-[#1e3c2c]"
                    title="Load this campaign back into Generator"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reuse</span>
                  </button>

                  <button
                    onClick={(e) => handleCreatePoster(item, e)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#11231a] hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 text-xs font-semibold transition-all border border-[#1e3b2b]"
                    title="Convert into a Visual Poster"
                  >
                    <Palette className="w-3 h-3" />
                    <span>Poster</span>
                  </button>
                </div>

                {/* Right utility actions: Copy & Delete */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={(e) => handleCopyText(item.content || item.title, item.id, e)}
                    className="p-1.5 rounded-lg bg-[#112017] hover:bg-[#1a3424] text-slate-300 hover:text-white transition-colors"
                    title="Copy text"
                  >
                    {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-1.5 rounded-lg bg-[#112017] hover:bg-rose-950/60 text-slate-400 hover:text-rose-400 transition-colors"
                    title="Delete from archive"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* View Details / Campaign Preview Modal */}
      <Modal
        isOpen={!!previewItem}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title || 'Campaign Archive Details'}
        maxWidth="max-w-4xl"
      >
        {previewItem && (
          <div className="space-y-6">
            {/* Metadata Header Bar */}
            <div className="bg-[#09120d] border border-[#1a3224] rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Topic</span>
                <span className="font-semibold text-emerald-300 text-sm">{previewItem.topic}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Audience</span>
                <span className="font-semibold text-cyan-300 text-sm">{previewItem.audience}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Language</span>
                <span className="font-semibold text-purple-300 text-sm">{previewItem.language}</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase font-bold text-slate-500 tracking-wider">Content Type</span>
                <span className="font-semibold text-eco-400 text-sm">{previewItem.contentType}</span>
              </div>
            </div>

            {/* Date and Time info */}
            <div className="flex items-center justify-between text-xs text-slate-400 px-1">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                <span>Generated on: <strong>{formatDate(previewItem.generatedDate || previewItem.date)}</strong> at {formatTime(previewItem.generatedDate || previewItem.date)}</span>
              </div>
              {previewItem.tone && (
                <span className="px-2 py-0.5 rounded-md bg-[#13231a] text-eco-300 border border-[#1f3b2c] text-[11px]">
                  Tone: {previewItem.tone}
                </span>
              )}
            </div>

            {/* Poster Canvas Display */}
            {previewItem.type === 'poster' && previewItem.previewData ? (
              <div className="space-y-4">
                <div className="flex flex-col items-center justify-center p-6 bg-[#08100c] rounded-2xl border border-[#1a3325]">
                  <PosterCanvas data={previewItem.previewData} />
                </div>

                {previewItem.previewData && (
                  <div className="bg-[#0b1611] p-4 rounded-xl border border-[#1b3124] text-xs space-y-2">
                    <h4 className="font-bold text-slate-200">Poster Specifications</h4>
                    <p className="text-slate-400"><strong>Headline:</strong> {previewItem.previewData.headline}</p>
                    <p className="text-slate-400"><strong>Subheadline:</strong> {previewItem.previewData.subheadline}</p>
                    <p className="text-slate-400"><strong>Call to Action:</strong> {previewItem.previewData.ctaText}</p>
                    <p className="text-slate-400"><strong>SDG Badge:</strong> {previewItem.previewData.badgeText}</p>
                  </div>
                )}
              </div>
            ) : previewItem.platforms ? (
              /* Social Media Platforms Tabs */
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-[#1b3124] pb-2">
                  {Object.keys(previewItem.platforms).map((plat) => (
                    <button
                      key={plat}
                      onClick={() => setModalActiveTab(plat)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                        modalActiveTab === plat || (modalActiveTab === 'content' && plat === Object.keys(previewItem.platforms)[0])
                          ? 'bg-eco-500 text-slate-950 shadow-md'
                          : 'bg-[#0f1b15] text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {plat}
                    </button>
                  ))}
                </div>

                {(() => {
                  const currentPlatKey = (previewItem.platforms[modalActiveTab] ? modalActiveTab : Object.keys(previewItem.platforms)[0]);
                  const platData = previewItem.platforms[currentPlatKey];
                  if (!platData) return null;
                  return (
                    <div className="bg-[#08110c] border border-[#1a3124] rounded-xl p-5 space-y-4">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-500">Caption & Body</span>
                        <p className="text-slate-200 text-sm whitespace-pre-wrap font-sans mt-1 leading-relaxed">
                          {platData.caption}
                        </p>
                      </div>
                      {platData.shortMessage && (
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500">Highlight</span>
                          <p className="text-eco-400 text-xs mt-0.5">{platData.shortMessage}</p>
                        </div>
                      )}
                      {platData.callToAction && (
                        <div>
                          <span className="text-[10px] uppercase font-bold text-slate-500">Call to Action</span>
                          <p className="text-slate-300 text-xs mt-0.5">{platData.callToAction}</p>
                        </div>
                      )}
                      {platData.hashtags && platData.hashtags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {platData.hashtags.map((tag, i) => (
                            <span key={i} className="text-xs px-2.5 py-0.5 rounded-md bg-[#102218] text-eco-300 border border-[#1e3e2c] font-mono">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </div>
            ) : (
              /* Structured Content / Markdown View */
              <div className="space-y-4">
                {/* Short description */}
                {previewItem.shortDescription && (
                  <div className="p-4 rounded-xl bg-[#0d1c15] border border-eco-500/20 text-eco-200 text-sm">
                    {previewItem.shortDescription}
                  </div>
                )}

                {/* Main Content Body */}
                <div className="bg-[#08110c] border border-[#1a3124] rounded-xl p-5 text-slate-200 text-sm whitespace-pre-wrap leading-relaxed max-h-[340px] overflow-y-auto font-sans">
                  {previewItem.content}
                </div>

                {/* Key Facts & Action Points */}
                {(previewItem.keyFacts?.length > 0 || previewItem.actionPoints?.length > 0) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {previewItem.keyFacts?.length > 0 && (
                      <div className="bg-[#0a1510] border border-[#172d20] p-3.5 rounded-xl space-y-2">
                        <h5 className="font-bold text-xs text-eco-400 uppercase tracking-wider flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Key Ecological Facts</span>
                        </h5>
                        <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                          {previewItem.keyFacts.map((fact, i) => (
                            <li key={i}>{fact}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {previewItem.actionPoints?.length > 0 && (
                      <div className="bg-[#0a1510] border border-[#172d20] p-3.5 rounded-xl space-y-2">
                        <h5 className="font-bold text-xs text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Action Points</span>
                        </h5>
                        <ul className="text-xs text-slate-300 space-y-1.5 list-disc pl-4">
                          {previewItem.actionPoints.map((point, i) => (
                            <li key={i}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {/* Call to Action & Hashtags */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {previewItem.callToAction && (
                    <div className="text-xs text-slate-300">
                      <strong>Call to Action:</strong> <span className="text-eco-400">{previewItem.callToAction}</span>
                    </div>
                  )}

                  {previewItem.hashtags && previewItem.hashtags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {previewItem.hashtags.map((tag, i) => (
                        <span key={i} className="text-xs px-2.5 py-0.5 rounded-md bg-[#102218] text-eco-300 border border-[#1e3e2c] font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Modal Bottom Actions Footer */}
            <div className="pt-4 border-t border-[#1c3326] flex flex-wrap items-center justify-between gap-3">
              {/* Left Action Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleReuse(previewItem)}
                  className="btn-primary text-xs !py-2 !px-4"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reuse in Generator</span>
                </button>

                <button
                  onClick={() => handleCreatePoster(previewItem)}
                  className="btn-secondary text-xs !py-2 !px-4 text-emerald-300"
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Create Poster</span>
                </button>
              </div>

              {/* Right Utility Buttons */}
              <div className="flex items-center gap-2">
                {previewItem.content && (
                  <button
                    onClick={() => handleCopyText(previewItem.content, previewItem.id)}
                    className="btn-secondary text-xs !py-2 !px-3"
                  >
                    {copiedId === previewItem.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === previewItem.id ? 'Copied' : 'Copy Text'}</span>
                  </button>
                )}

                <button
                  onClick={() => handleDelete(previewItem.id)}
                  className="btn-secondary text-xs !py-2 !px-3 text-rose-400 hover:text-rose-300"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>

                <button
                  onClick={() => setPreviewItem(null)}
                  className="btn-secondary text-xs !py-2 !px-3"
                >
                  <span>Close</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default History;
