import React from 'react';
import { ShieldCheck, Lock, AlertTriangle, Cpu, CheckCircle2, Zap } from 'lucide-react';

export default function AuditView({ data }) {
  const protocolRelative = data.filter(d => d.protocol === 'Protocol-Relative');
  const thirdPartyAds = data.filter(d => d.category === 'Ad Network' || d.category === 'Analytics' || d.category === 'Push Notifications');
  const fonts = data.filter(d => d.category === 'Font CDN');
  const cssBundles = data.filter(d => d.category === 'CSS Stylesheet');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Security Header */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: '700' }}>Security & Resource Performance Audit</h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>Automated compliance & asset optimization audit for Devanshu Sain Dataset</p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ padding: '8px 16px', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Audit Rating</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#10b981' }}>Grade A-</div>
          </div>
          <div style={{ padding: '8px 16px', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Asset Health</div>
            <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#38bdf8' }}>Optimal</div>
          </div>
        </div>
      </div>

      {/* Audit Sections Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '20px' }}>
        {/* Section 1: Protocol Audit */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-cyan)', marginBottom: '14px' }}>
            <Lock size={18} /> Protocol & Transport Security
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            {protocolRelative.length} resources use protocol-relative URLs (<code>//domain.com</code>). 
            Modern web standards recommend explicit <code>https://</code> prefixes to avoid scheme downgrades.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {protocolRelative.map(item => (
              <div key={item.id} style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span>{item.url}</span>
                <span className="badge badge-amber">Relative</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Third-Party Footprint */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-amber)', marginBottom: '14px' }}>
            <AlertTriangle size={18} /> Third-Party Tracking & Ads ({thirdPartyAds.length})
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            Third-party ad networks (DoubleClick), engagement tools (iZooto), and trackers (Google Analytics, Meta Pixel) were detected.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {thirdPartyAds.map(item => (
              <div key={item.id} style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{item.domain}</span>
                <span className="badge badge-rose">{item.category}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Performance Pre-Connect Hints */}
        <div className="glass-card" style={{ padding: '24px' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-emerald)', marginBottom: '14px' }}>
            <Zap size={18} /> Resource Pre-loading & Font Optimization
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
            The website utilizes WOFF2 fonts with <code>preload</code> links and preconnect directives for optimal Core Web Vitals (FCP & LCP).
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {fonts.map(item => (
              <div key={item.id} style={{ padding: '8px 12px', background: 'rgba(0,0,0,0.2)', borderRadius: '6px', fontSize: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'var(--font-mono)' }}>{item.url}</span>
                <span className="badge badge-emerald">{item.hint}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
