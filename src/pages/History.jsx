import React, { useState } from 'react';
import { 
  History as HistoryIcon, Search, Filter, Trash2, 
  Download, Copy, Check, Eye, RefreshCw, FileText, 
  Image as ImageIcon, Sparkles, AlertTriangle, ExternalLink,
  Flame, HelpCircle, BookOpen, MessageSquare
} from 'lucide-react';
import { 
  getHistory, deleteHistoryItem, clearAllHistory, 
  exportHistoryJSON, resetToSampleData 
} from '../utils/storage';
import { PosterCanvas } from '../components/PosterCanvas';
import { Modal } from '../components/Modal';

export const History = ({ setActivePage, showToast, onHistoryUpdate }) => {
  const [items, setItems] = useState(() => getHistory());
  const [filterType, setFilterType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [previewItem, setPreviewItem] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const refreshList = () => {
    const fresh = getHistory();
    setItems(fresh);
    if (onHistoryUpdate) onHistoryUpdate();
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const updated = deleteHistoryItem(id);
    setItems(updated);
    if (onHistoryUpdate) onHistoryUpdate();
    showToast('Item deleted from archive.', 'info');
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear your generation history?')) {
      const updated = clearAllHistory();
      setItems(updated);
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
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    showToast('Copied content to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredItems = items.filter(item => {
    const matchesFilter = filterType === 'all' || item.type === filterType;
    const q = searchQuery.toLowerCase();
    const matchesSearch = 
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.topic && item.topic.toLowerCase().includes(q)) ||
      (item.content && item.content.toLowerCase().includes(q));
    return matchesFilter && matchesSearch;
  });

  const getItemIcon = (type) => {
    switch (type) {
      case 'poster': return <ImageIcon className="w-4 h-4 text-teal-400" />;
      case 'slogan': return <Flame className="w-4 h-4 text-amber-400" />;
      case 'factsheet': return <FileText className="w-4 h-4 text-cyan-400" />;
      case 'quiz': return <HelpCircle className="w-4 h-4 text-emerald-400" />;
      case 'article': return <BookOpen className="w-4 h-4 text-indigo-400" />;
      default: return <MessageSquare className="w-4 h-4 text-eco-400" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-eco-500/10 border border-eco-500/30 text-eco-400 text-xs font-semibold uppercase tracking-wider">
            <HistoryIcon className="w-3.5 h-3.5" />
            <span>Campaign Archives</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white">
            Generated Content History
          </h1>
          <p className="text-slate-400 text-sm">
            Review, copy, re-download, or export all your generated environmental posters and copy.
          </p>
        </div>

        {/* Global Toolbar */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportHistoryJSON}
            className="btn-secondary text-xs !py-2"
            title="Export all data as JSON"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={handleResetSample}
            className="btn-secondary text-xs !py-2 text-slate-300"
            title="Restore sample campaigns"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Demo Data</span>
          </button>

          {items.length > 0 && (
            <button
              onClick={handleClearAll}
              className="btn-secondary text-xs !py-2 text-rose-400 hover:text-rose-300 hover:border-rose-500/40"
              title="Delete all records"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-card p-4 border-eco-500/20 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search campaigns by keyword..."
            className="glass-input w-full pl-9 text-xs"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {[
            { id: 'all', label: 'All Items' },
            { id: 'poster', label: 'Posters' },
            { id: 'social', label: 'Social Posts' },
            { id: 'slogan', label: 'Slogans' },
            { id: 'article', label: 'Articles' },
            { id: 'factsheet', label: 'Fact Sheets' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filterType === tab.id
                  ? 'bg-eco-500 text-slate-950 shadow-md'
                  : 'bg-[#0d1612] text-slate-400 hover:text-slate-200 border border-[#1b3124]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content Grid */}
      {filteredItems.length === 0 ? (
        <div className="glass-card p-12 text-center space-y-4 border-dashed border-[#1c3326]">
          <div className="w-14 h-14 rounded-2xl bg-[#112219] mx-auto flex items-center justify-center text-slate-500">
            <HistoryIcon className="w-7 h-7" />
          </div>
          <div className="max-w-md mx-auto">
            <h3 className="text-lg font-bold text-white">No Generated Items Found</h3>
            <p className="text-xs text-slate-400 mt-1">
              {searchQuery ? 'No results match your search query.' : 'You have not created any campaigns yet.'}
            </p>
          </div>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => setActivePage('content-gen')}
              className="btn-primary text-xs"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Content</span>
            </button>
            <button
              onClick={handleResetSample}
              className="btn-secondary text-xs"
            >
              <span>Restore Samples</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="glass-card glass-card-hover p-5 cursor-pointer flex flex-col justify-between group border-[#1c3527]"
            >
              {/* Card Header */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-[#14261d] border border-[#1e3c2c]">
                      {getItemIcon(item.type)}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-eco-400">
                      {item.type}
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-500">
                    {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-white group-hover:text-eco-300 transition-colors line-clamp-2">
                  {item.title}
                </h3>

                {/* Body Preview */}
                {item.type === 'poster' && item.previewData ? (
                  <div className="overflow-hidden rounded-xl bg-black/40 border border-[#1b3124] p-1 pointer-events-none scale-95 transform origin-top">
                    <PosterCanvas data={item.previewData} className="!max-w-full" />
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 line-clamp-4 leading-relaxed font-mono bg-[#09110d] p-3 rounded-xl border border-[#16271e]">
                    {item.content}
                  </p>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="pt-4 mt-4 border-t border-[#182c20] flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500 truncate max-w-[120px]">
                  {item.topic || 'Campaign'}
                </span>

                <div className="flex items-center gap-1">
                  {item.content && (
                    <button
                      onClick={(e) => handleCopyText(item.content, item.id, e)}
                      className="p-1.5 rounded-lg bg-[#112017] hover:bg-eco-500 hover:text-slate-950 text-slate-300 transition-colors"
                      title="Copy content"
                    >
                      {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  )}

                  <button
                    onClick={(e) => handleDelete(item.id, e)}
                    className="p-1.5 rounded-lg bg-[#112017] hover:bg-rose-950 hover:text-rose-400 text-slate-400 transition-colors"
                    title="Delete item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Preview Modal */}
      <Modal
        isOpen={!!previewItem}
        onClose={() => setPreviewItem(null)}
        title={previewItem?.title || 'Campaign Preview'}
      >
        {previewItem && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#1c3326] text-xs text-slate-400">
              <span>Type: <strong className="text-eco-400 uppercase">{previewItem.type}</strong></span>
              <span>Saved on: {new Date(previewItem.date).toLocaleString()}</span>
            </div>

            {previewItem.type === 'poster' && previewItem.previewData ? (
              <div className="flex flex-col items-center justify-center p-4 bg-[#08100c] rounded-2xl">
                <PosterCanvas data={previewItem.previewData} />
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-[#08110c] border border-[#1a3124] rounded-xl p-4 text-slate-200 text-sm font-mono whitespace-pre-wrap leading-relaxed max-h-[400px] overflow-y-auto">
                  {previewItem.content}
                </div>

                {previewItem.tags && (
                  <div className="flex flex-wrap gap-1.5">
                    {previewItem.tags.map((tag, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 rounded-md bg-[#102218] text-eco-300 border border-[#1e3e2c]">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div className="pt-4 border-t border-[#1c3326] flex justify-end gap-3">
              {previewItem.content && (
                <button
                  onClick={() => handleCopyText(previewItem.content, previewItem.id)}
                  className="btn-primary text-xs"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Text</span>
                </button>
              )}
              <button
                onClick={() => setPreviewItem(null)}
                className="btn-secondary text-xs"
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};
