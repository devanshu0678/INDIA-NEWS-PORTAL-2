import React from 'react';
import { 
  Globe, 
  Layers, 
  Lock, 
  Zap, 
  ExternalLink,
  PieChart,
  BarChart3,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export default function DashboardView({ data }) {
  // Aggregate Metrics
  const totalUrls = data.length;
  const uniqueDomains = Array.from(new Set(data.map(d => d.domain)));
  const httpsCount = data.filter(d => d.protocol === 'HTTPS').length;
  const protocolRelativeCount = data.filter(d => d.protocol === 'Protocol-Relative').length;
  const preconnectCount = data.filter(d => d.hint === 'preconnect' || d.hint === 'dns-prefetch').length;

  // Domain Distribution
  const domainCounts = {};
  data.forEach(d => {
    domainCounts[d.domain] = (domainCounts[d.domain] || 0) + 1;
  });
  const topDomains = Object.entries(domainCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  // Category Distribution
  const categoryCounts = {};
  data.forEach(d => {
    categoryCounts[d.category] = (categoryCounts[d.category] || 0) + 1;
  });
  const categoriesSorted = Object.entries(categoryCounts)
    .sort((a, b) => b[1] - a[1]);

  const getBarColor = (index) => {
    const colors = ['#6366f1', '#10b981', '#f59e0b', '#06b6d4', '#ec4899', '#8b5cf6'];
    return colors[index % colors.length];
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Stat Cards */}
      <div className="stats-grid">
        <div className="glass-card stat-card">
          <div className="stat-info">
            <h3>Total Analyzed URLs</h3>
            <div className="stat-value">{totalUrls}</div>
            <div className="stat-sub">From HTML source & spreadsheet</div>
          </div>
          <div className="stat-icon-wrapper">
            <Globe size={22} />
          </div>
        </div>

        <div className="glass-card stat-card cyan">
          <div className="stat-info">
            <h3>Unique Domains</h3>
            <div className="stat-value">{uniqueDomains.length}</div>
            <div className="stat-sub">CDNs & Third-Party Services</div>
          </div>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(6, 182, 212, 0.12)', color: '#06b6d4' }}>
            <Layers size={22} />
          </div>
        </div>

        <div className="glass-card stat-card emerald">
          <div className="stat-info">
            <h3>HTTPS Protocol Ratio</h3>
            <div className="stat-value">{Math.round((httpsCount / totalUrls) * 100 || 0)}%</div>
            <div className="stat-sub">{httpsCount} Secure, {protocolRelativeCount} Relative</div>
          </div>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.12)', color: '#10b981' }}>
            <Lock size={22} />
          </div>
        </div>

        <div className="glass-card stat-card amber">
          <div className="stat-info">
            <h3>Pre-Connect Optimizations</h3>
            <div className="stat-value">{preconnectCount}</div>
            <div className="stat-sub">DNS Prefetch & Preconnect Links</div>
          </div>
          <div className="stat-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.12)', color: '#f59e0b' }}>
            <Zap size={22} />
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="charts-grid">
        {/* Domain Distribution */}
        <div className="glass-card chart-card">
          <h3><BarChart3 size={20} color="#6366f1" /> Domain Breakdown (Top Origins)</h3>
          <div className="chart-bar-group" style={{ marginTop: '10px' }}>
            {topDomains.map(([domain, count], idx) => {
              const percentage = Math.round((count / totalUrls) * 100);
              return (
                <div key={domain} className="chart-bar-item">
                  <div className="chart-bar-label">
                    <span style={{ fontFamily: 'var(--font-mono)', fontWeight: '500' }}>{domain}</span>
                    <span>{count} assets ({percentage}%)</span>
                  </div>
                  <div className="chart-bar-track">
                    <div 
                      className="chart-bar-fill"
                      style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: getBarColor(idx) 
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Resource Category Breakdown */}
        <div className="glass-card chart-card">
          <h3><PieChart size={20} color="#10b981" /> Resource Types & Categories</h3>
          <div className="chart-bar-group" style={{ marginTop: '10px' }}>
            {categoriesSorted.map(([category, count], idx) => {
              const percentage = Math.round((count / totalUrls) * 100);
              return (
                <div key={category} className="chart-bar-item">
                  <div className="chart-bar-label">
                    <span style={{ fontWeight: '500' }}>{category}</span>
                    <span>{count} items ({percentage}%)</span>
                  </div>
                  <div className="chart-bar-track">
                    <div 
                      className="chart-bar-fill"
                      style={{ 
                        width: `${percentage}%`, 
                        backgroundColor: getBarColor(idx + 2) 
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Security & Insights Highlight */}
      <div className="glass-card" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <h3 style={{ fontSize: '1.1rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle2 size={20} color="#10b981" /> Executive Summary & Source Insights
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '6px', fontSize: '0.95rem' }}>Font CDN & Pre-resolutions</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Uses <code>fonts.gstatic.com</code> with both <code>preconnect</code> and <code>dns-prefetch</code> hints to eliminate font render-blocking latency.
            </p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ color: 'var(--accent-amber)', marginBottom: '6px', fontSize: '0.95rem' }}>Third-Party Trackers & Ads</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Identified Google Publisher Ads (<code>doubleclick.net</code>) and iZooto Push Engagement (<code>cdn.izooto.com</code>) loaded early via protocol-relative preconnects.
            </p>
          </div>
          <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            <h4 style={{ color: 'var(--accent-emerald)', marginBottom: '6px', fontSize: '0.95rem' }}>Modular WordPress CSS</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Stylesheet structure split cleanly into <code>inner-pages-common</code>, <code>inner-rhs</code>, <code>home.css</code>, and <code>splide.min.css</code>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
