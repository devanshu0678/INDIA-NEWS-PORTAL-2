import React, { useState } from 'react';
import { Mail, Check, ShieldCheck, Database, Heart } from 'lucide-react';

export default function SiteFooter({ onToggleInspector }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="glass-card" style={{ padding: '36px', marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Top Footer Row: Newsletter Signup */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '24px' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-primary)' }}>
            Subscribe to INDIA PULSE Daily Briefing
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Get top news stories, tech analysis, and breaking updates delivered straight to your inbox.
          </p>
        </div>

        <form onSubmit={handleSubscribe} style={{ display: 'flex', gap: '10px', width: '100%', maxWidth: '420px' }}>
          <input 
            type="email" 
            placeholder="Enter your email address..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)',
              background: 'rgba(0,0,0,0.3)',
              color: '#fff',
              outline: 'none'
            }}
          />
          <button type="submit" className="btn-primary" style={{ whiteSpace: 'nowrap' }}>
            {subscribed ? <Check size={16} /> : <Mail size={16} />}
            {subscribed ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
      </div>

      {/* Middle Footer Row: Category Links & Tools */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px', fontSize: '0.88rem' }}>
        <div>
          <h4 style={{ fontWeight: '700', marginBottom: '12px', color: 'var(--text-primary)' }}>Categories</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)' }}>
            <li>Technology & AI</li>
            <li>World Politics</li>
            <li>Sports & Cricket</li>
            <li>Entertainment & Cinema</li>
            <li>Business & Economy</li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontWeight: '700', marginBottom: '12px', color: 'var(--text-primary)' }}>Developer & Source Tools</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-secondary)' }}>
            <li onClick={onToggleInspector} style={{ cursor: 'pointer', color: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Database size={14} /> Open Source Inspector & Asset Audit
            </li>
            <li>Network Waterfall Timing</li>
            <li>Google Fonts & CDN Inspector</li>
            <li>HTML Head Code Generator</li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontWeight: '700', marginBottom: '12px', color: 'var(--text-primary)' }}>About INDIA PULSE</h4>
          <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', fontSize: '0.85rem' }}>
            A next-generation digital news platform delivering real-time world coverage, tech insights, and sports updates with zero latency.
          </p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        <div>© 2026 INDIA PULSE • Devanshu Sain Media Platform. All rights reserved.</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          Crafted with <Heart size={14} color="#f43f5e" fill="#f43f5e" /> for complete web excellence.
        </div>
      </div>
    </footer>
  );
}
