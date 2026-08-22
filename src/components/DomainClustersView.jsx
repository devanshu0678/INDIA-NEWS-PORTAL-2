import React from 'react';
import { Globe, Server, ShieldCheck, Cpu, ArrowUpRight, Copy, Check } from 'lucide-react';

export default function DomainClustersView({ data, onNotify }) {
  // Group assets by domain
  const domainsMap = {};
  data.forEach(item => {
    if (!domainsMap[item.domain]) {
      domainsMap[item.domain] = [];
    }
    domainsMap[item.domain].push(item);
  });

  const domainEntries = Object.entries(domainsMap).sort((a, b) => b[1].length - a[1].length);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Header Banner */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Server size={20} color="var(--accent-cyan)" /> Domain Origin Clustering & Network Topography
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Grouped by host domain origins ({domainEntries.length} unique hosts handling {data.length} assets)
          </p>
        </div>

        <div className="badge badge-emerald" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>
          All Origins Operational
        </div>
      </div>

      {/* Domain Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        {domainEntries.map(([domain, assets]) => {
          const isFirstParty = domain.includes('india.com');
          const categories = Array.from(new Set(assets.map(a => a.category)));
          
          return (
            <div key={domain} className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <span className={`badge ${isFirstParty ? 'badge-emerald' : 'badge-purple'}`} style={{ marginBottom: '8px' }}>
                    {isFirstParty ? 'First-Party CDN Origin' : 'Third-Party External CDN'}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', fontWeight: '700', fontFamily: 'var(--font-mono)', color: 'var(--text-primary)' }}>
                    {domain}
                  </h3>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--accent-primary)' }}>
                    {assets.length}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>resources</div>
                </div>
              </div>

              {/* Categories Tags */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <span key={cat} style={{ fontSize: '0.75rem', padding: '3px 8px', borderRadius: '4px', background: 'rgba(255,255,255,0.06)', color: 'var(--text-secondary)' }}>
                    {cat}
                  </span>
                ))}
              </div>

              {/* Assets list preview inside domain */}
              <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-md)', padding: '12px', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {assets.map((asset, idx) => (
                  <div key={asset.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                    <span style={{ color: '#38bdf8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '280px' }}>
                      {asset.url}
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {asset.hint}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
