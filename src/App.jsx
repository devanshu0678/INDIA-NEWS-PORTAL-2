import React, { useState, useEffect } from 'react';
import IndiaHeader from './components/IndiaHeader';
import CricketWidget from './components/CricketWidget';
import HeroCarousel from './components/HeroCarousel';
import NewsGrid from './components/NewsGrid';
import TrendingSidebar from './components/TrendingSidebar';
import ArticleModal from './components/ArticleModal';
import DevanshuSheetModal from './components/DevanshuSheetModal';
import SiteFooter from './components/SiteFooter';

import { newsArticles } from './data/indiaPortalData';
import { CheckCircle } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isSheetModalOpen, setIsSheetModalOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const [toastMessage, setToastMessage] = useState(null);

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleNotify = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const filteredArticles = newsArticles.filter(item => {
    if (activeCategory === 'ALL') return true;
    return item.category === activeCategory;
  });

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Header & Category Navigation */}
      <IndiaHeader
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenSheetModal={() => setIsSheetModalOpen(true)}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Container */}
      <div className="app-container" style={{ flex: 1, marginTop: '20px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Live Cricket Score Widget */}
          <CricketWidget />

          {/* Hero Featured Story Carousel */}
          <HeroCarousel 
            articles={newsArticles} 
            onSelectArticle={(article) => setSelectedArticle(article)} 
          />

          {/* News Grid + Sidebar Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 340px', gap: '28px' }}>
            <NewsGrid 
              articles={filteredArticles} 
              onSelectArticle={(article) => setSelectedArticle(article)} 
            />
            <TrendingSidebar 
              articles={newsArticles} 
              onSelectArticle={(article) => setSelectedArticle(article)} 
            />
          </div>
        </div>

        {/* Footer */}
        <SiteFooter onToggleInspector={() => setIsSheetModalOpen(true)} />
      </div>

      {/* Full Story Reader Modal */}
      {selectedArticle && (
        <ArticleModal 
          article={selectedArticle} 
          onClose={() => setSelectedArticle(null)}
          onNotify={handleNotify}
        />
      )}

      {/* Devanshu Sain Sheet Dataset Modal */}
      <DevanshuSheetModal 
        isOpen={isSheetModalOpen}
        onClose={() => setIsSheetModalOpen(false)}
        onNotify={handleNotify}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="toast-notice">
          <CheckCircle size={18} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
