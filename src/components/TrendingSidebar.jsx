import React, { useState } from 'react';
import { TrendingUp, Sun, Vote, Hash, Sparkles } from 'lucide-react';

export default function TrendingSidebar({ articles, onSelectArticle }) {
  const [pollVoted, setPollVoted] = useState(false);
  const [pollResults, setPollResults] = useState({ yes: 74, no: 26 });

  const handleVote = (option) => {
    if (!pollVoted) {
      setPollVoted(true);
      if (option === 'yes') {
        setPollResults({ yes: pollResults.yes + 1, no: pollResults.no });
      } else {
        setPollResults({ yes: pollResults.yes, no: pollResults.no + 1 });
      }
    }
  };

  const hashtags = ['#QuantumAI2026', '#GlobalSummit', '#CricketFinal', '#TechStocks', '#SpaceLunarStream'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Weather & Market Widget */}
      <div className="glass-card" style={{ padding: '18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Sun size={24} color="#f59e0b" />
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: '700' }}>New Delhi • 28°C</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Clear Skies • AQI 42 (Good)</div>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#10b981' }}>SENSEX +420 ▲</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>84,250.40</div>
        </div>
      </div>

      {/* Top Trending Headlines */}
      <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-primary)' }}>
          <TrendingUp size={18} /> Top Trending Stories
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {articles.slice(0, 4).map((item, idx) => (
            <div 
              key={item.id} 
              onClick={() => onSelectArticle(item)}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '12px',
                padding: '8px',
                borderRadius: '8px',
                cursor: 'pointer',
                transition: 'background 0.2s ease',
                background: 'rgba(0,0,0,0.15)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(0,0,0,0.15)'}
            >
              <div style={{ fontSize: '1.2rem', fontWeight: '800', color: 'var(--accent-primary)', minWidth: '24px' }}>
                0{idx + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', fontWeight: '600', color: 'var(--text-primary)', lineHeight: '1.3' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {item.timeAgo} • {item.readTime}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live Opinion Poll */}
      <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-emerald)' }}>
          <Vote size={18} /> Live Audience Poll
        </h3>

        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          Will Quantum AI compute replace classic cloud datacenters by 2030?
        </p>

        {!pollVoted ? (
          <div style={{ display: 'flex', gap: '10px' }}>
            <button className="btn-secondary" onClick={() => handleVote('yes')} style={{ flex: 1, justifyContent: 'center' }}>
              Yes (Agree)
            </button>
            <button className="btn-secondary" onClick={() => handleVote('no')} style={{ flex: 1, justifyContent: 'center' }}>
              No (Disagree)
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '0.82rem', color: '#10b981', fontWeight: '600' }}>
              Thank you for voting! Results:
            </div>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span>Yes ({pollResults.yes}%)</span>
                <span>No ({pollResults.no}%)</span>
              </div>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginTop: '4px' }}>
                <div style={{ width: `${pollResults.yes}%`, height: '100%', background: 'var(--accent-emerald)' }} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Trending Hashtags */}
      <div className="glass-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-secondary)' }}>
          Popular Topics
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {hashtags.map(tag => (
            <span key={tag} style={{ fontSize: '0.78rem', padding: '4px 10px', borderRadius: '12px', background: 'rgba(99,102,241,0.15)', color: '#818cf8', fontWeight: '500' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
