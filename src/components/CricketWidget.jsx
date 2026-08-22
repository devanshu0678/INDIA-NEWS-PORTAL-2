import React from 'react';
import { Activity, Trophy, Flame } from 'lucide-react';
import { liveCricketScore } from '../data/indiaPortalData';

export default function CricketWidget() {
  return (
    <div className="glass-card" style={{
      padding: '20px',
      background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(6, 182, 212, 0.1) 100%)',
      border: '1px solid rgba(16, 185, 129, 0.3)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', fontWeight: '700', color: '#34d399' }}>
          <Trophy size={16} /> {liveCricketScore.match}
        </div>
        <span className="badge badge-emerald" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span className="liveBlink" style={{ width: '6px', height: '6px', background: '#34d399', borderRadius: '50%', display: 'inline-block' }} /> {liveCricketScore.status}
        </span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(0,0,0,0.25)', padding: '12px 16px', borderRadius: 'var(--radius-md)' }}>
        <div>
          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{liveCricketScore.teamA}: <strong style={{ color: '#fff' }}>{liveCricketScore.scoreA}</strong></div>
          <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#ffffff', marginTop: '2px' }}>
            {liveCricketScore.teamB}: <span style={{ color: '#34d399' }}>{liveCricketScore.scoreB}</span>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.82rem', fontWeight: '700', color: '#22d3ee' }}>{liveCricketScore.result}</div>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
            Recent: {liveCricketScore.recentBalls}
          </div>
        </div>
      </div>
    </div>
  );
}
