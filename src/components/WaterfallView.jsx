import React from 'react';
import { Activity, Clock, Zap, ArrowRight } from 'lucide-react';

export default function WaterfallView({ data }) {
  // Sort data by hint priority (preconnect -> dns-prefetch -> preload -> stylesheet/script)
  const getPriority = (hint) => {
    switch (hint) {
      case 'preconnect': return 1;
      case 'dns-prefetch': return 2;
      case 'preload': return 3;
      case 'stylesheet': return 4;
      case 'icon': return 5;
      case 'script': return 6;
      default: return 7;
    }
  };

  const sortedWaterfall = [...data].sort((a, b) => getPriority(a.hint) - getPriority(b.hint));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Activity size={20} color="var(--accent-emerald)" /> Resource Load Waterfall & Timing Sequence
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Simulated browser request waterfall based on HTML header priority hints (Preconnect &rarr; Preload &rarr; Stylesheets &rarr; Scripts)
          </p>
        </div>

        <div style={{ display: 'flex', gap: '16px', fontSize: '0.8rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fbbf24' }}></span> Preconnect / DNS
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#c084fc' }}></span> Preload Assets
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#22d3ee' }}></span> Stylesheet Parsing
          </div>
        </div>
      </div>

      {/* Waterfall Grid */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {sortedWaterfall.map((item, index) => {
          let barStart = '0%';
          let barWidth = '30%';
          let color = '#22d3ee';

          if (item.hint === 'preconnect' || item.hint === 'dns-prefetch') {
            barStart = '0%';
            barWidth = '15%';
            color = '#fbbf24';
          } else if (item.hint === 'preload') {
            barStart = '15%';
            barWidth = '45%';
            color = '#c084fc';
          } else if (item.category === 'CSS Stylesheet') {
            barStart = '25%';
            barWidth = '50%';
            color = '#22d3ee';
          } else {
            barStart = '40%';
            barWidth = '55%';
            color = '#34d399';
          }

          return (
            <div key={item.id} style={{ display: 'grid', gridTemplateColumns: '220px 140px 1fr', gap: '16px', alignItems: 'center', padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#38bdf8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={item.url}>
                {item.url}
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span className="badge badge-purple" style={{ fontSize: '0.7rem', padding: '2px 6px' }}>
                  {item.hint}
                </span>
              </div>

              <div style={{ position: 'relative', height: '18px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div 
                  style={{ 
                    position: 'absolute',
                    left: barStart,
                    width: barWidth,
                    height: '100%',
                    background: color,
                    borderRadius: '4px',
                    opacity: 0.85
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
