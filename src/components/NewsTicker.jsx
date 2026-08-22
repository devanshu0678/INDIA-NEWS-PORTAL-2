import React from 'react';
import { Flame, Clock } from 'lucide-react';
import { tickerHeadlines } from '../data/newsData';

export default function NewsTicker() {
  return (
    <div style={{
      background: 'linear-gradient(90deg, #991b1b 0%, #dc2626 50%, #991b1b 100%)',
      color: '#ffffff',
      padding: '8px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      fontSize: '0.85rem',
      fontWeight: '600',
      overflow: 'hidden',
      boxShadow: '0 2px 10px rgba(220, 38, 38, 0.3)'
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
        letterSpacing: '0.05em',
        whiteSpace: 'nowrap'
      }}>
        <span className="liveBlink" style={{ width: '8px', height: '8px', background: '#ef4444', borderRadius: '50%', display: 'inline-block' }} />
        <Flame size={12} color="#fca5a5" /> Live Ticker
      </div>

      <div style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        width: '100%'
      }}>
        <div style={{
          display: 'inline-block',
          animation: 'tickerScroll 35s linear infinite',
          paddingLeft: '100%'
        }}>
          {tickerHeadlines.join('  •  ')}
        </div>
      </div>

      <style>{`
        @keyframes tickerScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }
      `}</style>
    </div>
  );
}
