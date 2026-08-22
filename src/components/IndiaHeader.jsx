import React from 'react';
import { Newspaper, Flame, Search, Database, Sun, Moon, Sparkles, Activity } from 'lucide-react';
import { breakingHeadlines } from '../data/indiaPortalData';

export default function IndiaHeader({ 
  activeCategory, 
  onSelectCategory, 
  onOpenSheetModal, 
  theme, 
  setTheme 
}) {
  const categories = [
    { id: 'ALL', name: 'Home' },
    { id: 'India News', name: 'India News' },
    { id: 'Cricket & Sports', name: 'Cricket & Sports' },
    { id: 'Technology', name: 'Tech & AI' },
    { id: 'Bollywood', name: 'Bollywood' },
    { id: 'Business', name: 'Business' }
  ];

  return (
    <header style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Top Ticker */}
      <div style={{
        background: 'linear-gradient(90deg, #b91c1c 0%, #dc2626 50%, #991b1b 100%)',
        color: '#ffffff',
        padding: '8px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        fontSize: '0.85rem',
        fontWeight: '600',
        overflow: 'hidden'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: '#000000',
          padding: '3px 10px',
          borderRadius: '4px',
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap'
        }}>
          <span className="liveBlink" style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', display: 'inline-block' }} />
          <Flame size={12} color="#fca5a5" /> Breaking
        </div>

        <div style={{ overflow: 'hidden', whiteSpace: 'nowrap', width: '100%' }}>
          <div style={{ display: 'inline-block', animation: 'tickerScroll 35s linear infinite', paddingLeft: '100%' }}>
            {breakingHeadlines.join('  •  ')}
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="glass-card" style={{
        margin: '16px 24px 0 24px',
        padding: '18px 28px',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '46px',
            height: '46px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 50%, #991b1b 100%)',
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            boxShadow: '0 4px 14px rgba(239, 68, 68, 0.4)'
          }}>
            <Newspaper size={26} />
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{ fontSize: '1.45rem', fontWeight: '800', letterSpacing: '-0.02em', background: 'linear-gradient(135deg, #ffffff 30%, #fca5a5 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                INDIA.COM • NEWS PORTAL
              </h1>
              <span className="badge badge-emerald">Verified Media</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
              Devanshu Sain Source Dataset • Saturday, 22 August 2026
            </p>
          </div>
        </div>

        {/* Action Buttons: Source Sheet Modal & Theme */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button className="btn-primary" onClick={onOpenSheetModal}>
            <Database size={16} /> View Devanshu Sheet Data
          </button>
          <button 
            className="btn-icon" 
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </div>

      {/* Category Nav Bar */}
      <div className="glass-card" style={{ margin: '12px 24px 0 24px', padding: '8px 16px', display: 'flex', gap: '8px', overflowX: 'auto' }}>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            style={{
              padding: '8px 18px',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.88rem',
              fontWeight: activeCategory === cat.id ? '700' : '500',
              border: '1px solid',
              borderColor: activeCategory === cat.id ? 'var(--accent-primary)' : 'transparent',
              background: activeCategory === cat.id ? 'var(--accent-primary)' : 'transparent',
              color: activeCategory === cat.id ? '#ffffff' : 'var(--text-secondary)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease'
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </header>
  );
}
