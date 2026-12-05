import React, { useState, useEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { Dashboard } from './pages/Dashboard';
import { ContentGen } from './pages/ContentGen';
import { SocialGen } from './pages/SocialGen';
import { PosterGen } from './pages/PosterGen';
import { History } from './pages/History';
import { About } from './pages/About';
import { getHistory } from './utils/storage';

export function App() {
  const [activePage, updateActivePage] = useState('dashboard');
  const transition = useRef(null);
  const mainRef = useRef(null);
  const setActivePage = (page) => {
    if (page === activePage) {
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      return;
    }
    transition.current?.skipTransition();
    const update = () => {
      flushSync(() => updateActivePage(page));
      window.scrollTo({ top: 0, behavior: 'instant' });
      mainRef.current?.focus({ preventScroll: true });
    };
    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      transition.current = document.startViewTransition(update);
    } else {
      update();
    }
  };
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const [historyCount, setHistoryCount] = useState(0);

  // Cross-page state transfers
  const [selectedTopic, setSelectedTopic] = useState('');
  const [posterPresetData, setPosterPresetData] = useState(null);
  const [contentPresetData, setContentPresetData] = useState(null);
  const [socialPresetData, setSocialPresetData] = useState(null);

  const updateHistoryCount = () => {
    const list = getHistory();
    setHistoryCount(list.length);
  };

  useEffect(() => {
    updateHistoryCount();
  }, []);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const handleClearToast = () => {
    setToast({ message: '', type: 'success' });
  };

  return (
    <div className="ecogen-theme min-h-screen flex flex-col bg-[#07080b] text-slate-100 selection:bg-eco-500 selection:text-slate-950 font-sans">
      {/* Sticky Header Navigation */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        historyCount={historyCount}
      />

      {/* Main App Page View Container */}
      <main id="main-content" ref={mainRef} tabIndex={-1} className="app-main">
        <div key={activePage} className="page-slide" data-page={activePage}>
        {activePage === 'dashboard' && (
          <Dashboard
            setActivePage={setActivePage}
            setSelectedTopic={setSelectedTopic}
            setPosterPresetData={setPosterPresetData}
            showToast={showToast}
          />
        )}

        {activePage === 'content-gen' && (
          <ContentGen
            initialTopic={selectedTopic}
            presetData={contentPresetData}
            setActivePage={setActivePage}
            setPosterPresetData={setPosterPresetData}
            showToast={showToast}
            onHistoryUpdate={updateHistoryCount}
          />
        )}

        {activePage === 'social-gen' && (
          <SocialGen
            initialTopic={selectedTopic}
            presetData={socialPresetData}
            setActivePage={setActivePage}
            setPosterPresetData={setPosterPresetData}
            showToast={showToast}
            onHistoryUpdate={updateHistoryCount}
          />
        )}

        {activePage === 'poster-gen' && (
          <PosterGen
            presetData={posterPresetData}
            showToast={showToast}
            onHistoryUpdate={updateHistoryCount}
          />
        )}

        {activePage === 'history' && (
          <History
            setActivePage={setActivePage}
            setPosterPresetData={setPosterPresetData}
            setContentPresetData={setContentPresetData}
            setSocialPresetData={setSocialPresetData}
            showToast={showToast}
            onHistoryUpdate={updateHistoryCount}
          />
        )}

        {activePage === 'about' && (
          <About
            setActivePage={setActivePage}
          />
        )}
        </div>
      </main>

      {/* Toast Alert Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={handleClearToast}
      />

      {/* Global Academic & SDG Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}

export default App;
