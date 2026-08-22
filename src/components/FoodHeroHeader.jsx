import React from 'react';
import { Clock, ShieldCheck, Flame, Zap } from 'lucide-react';

export default function FoodHeroHeader() {
  return (
    <div className="hero-header">
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(0,0,0,0.3)', padding: '6px 14px', borderRadius: '20px', fontSize: '0.82rem', fontWeight: '700', color: '#ffd700', marginBottom: '12px' }}>
        <Flame size={14} /> TASTE THE BEST IN TOWN
      </div>

      <h1>🍔 The Foodland Cafe</h1>
      <p>Freshly Prepared Fast Food • Delivered Hot & Crisp in 15–20 Minutes</p>

      <div className="hero-stats">
        <div className="hero-stat-pill">
          <Clock size={16} color="#ffd700" /> Express 15-20 Min Prep
        </div>
        <div className="hero-stat-pill">
          <Zap size={16} color="#00ffcc" /> Direct WhatsApp Ordering
        </div>
        <div className="hero-stat-pill">
          <ShieldCheck size={16} color="#ffffff" /> 100% Fresh & Hygienic
        </div>
      </div>
    </div>
  );
}
