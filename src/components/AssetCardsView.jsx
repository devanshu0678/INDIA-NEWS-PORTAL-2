import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  ExternalLink, 
  Copy, 
  Check, 
  FileCode2, 
  Type, 
  Zap, 
  ShieldAlert, 
  Image as ImageIcon, 
  Code, 
  Layers,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';

export default function AssetCardsView({ data, onNotify }) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [copiedId, setCopiedId] = useState(null);

  const categories = [
    { id: 'ALL', name: 'All Resources', count: data.length, icon: Layers },
    { id: 'CSS Stylesheet', name: 'Stylesheets', count: data.filter(d => d.category === 'CSS Stylesheet').length, icon: FileCode2 },
    { id: 'Font CDN', name: 'Typography / Fonts', count: data.filter(d => d.category === 'Font CDN').length, icon: Type },
    { id: 'Ad Network', name: 'Ad Networks', count: data.filter(d => d.category === 'Ad Network').length, icon: ShieldAlert },
    { id: 'Push Notifications', name: 'Push & Engagement', count: data.filter(d => d.category === 'Push Notifications').length, icon: Zap },
    { id: 'Media CDN', name: 'Images & Media', count: data.filter(d => d.category === 'Media CDN').length, icon: ImageIcon },
    { id: 'JS Script', name: 'Scripts & Analytics', count: data.filter(d => d.category.includes('Script') || d.category === 'Analytics').length, icon: Code }
  ];

  const filtered = data.filter(item => {
    const matchesSearch = item.url.toLowerCase().includes(search.toLowerCase()) ||
                          item.domain.toLowerCase().includes(search.toLowerCase()) ||
                          item.notes.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'ALL' || 
                       (selectedCategory === 'JS Script' ? (item.category.includes('Script') || item.category === 'Analytics') : item.category === selectedCategory);
    return matchesSearch && matchesCat;
  });

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    onNotify('Copied asset URL to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryColor = (cat) => {
    switch (cat) {
      case 'CSS Stylesheet': return { bg: 'rgba(6, 182, 212, 0.12)', border: 'rgba(6, 182, 212, 0.3)', text: '#22d3ee' };
      case 'Font CDN': return { bg: 'rgba(168, 85, 247, 0.12)', border: 'rgba(168, 85, 247, 0.3)', text: '#c084fc' };
      case 'Ad Network': return { bg: 'rgba(244, 63, 94, 0.12)', border: 'rgba(244, 63, 94, 0.3)', text: '#fb7185' };
      case 'Push Notifications': return { bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.3)', text: '#fbbf24' };
      case 'Media CDN': return { bg: 'rgba(16, 185, 129, 0.12)', border: 'rgba(16, 185, 129, 0.3)', text: '#34d399' };
      default: return { bg: 'rgba(99, 102, 241, 0.12)', border: 'rgba(99, 102, 241, 0.3)', text: '#818cf8' };
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Category Pills Header */}
      <div className="glass-card" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '14px' }}>
          <div className="search-box" style={{ maxWidth: '420px', flex: 1 }}>
            <Search size={18} className="search-icon" />
            <input 
              type="text" 
              placeholder="Search assets, origins, or specs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Displaying <strong style={{ color: 'var(--text-primary)' }}>{filtered.length}</strong> inspected resources
          </div>
        </div>

        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
          {categories.map(cat => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? '600' : '500',
                  border: '1px solid',
                  borderColor: isActive ? 'var(--accent-primary)' : 'var(--border-color)',
                  background: isActive ? 'rgba(99, 102, 241, 0.15)' : 'rgba(0,0,0,0.2)',
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={14} color={isActive ? '#818cf8' : 'currentColor'} />
                {cat.name}
                <span style={{ 
                  fontSize: '0.75rem', 
                  padding: '2px 6px', 
                  borderRadius: '10px', 
                  background: isActive ? 'var(--accent-primary)' : 'rgba(255,255,255,0.08)',
                  color: '#fff'
                }}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Asset Cards Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', 
        gap: '20px' 
      }}>
        {filtered.map(item => {
          const style = getCategoryColor(item.category);
          const fullUrl = item.url.startsWith('//') ? `https:${item.url}` : item.url;
          
          return (
            <div 
              key={item.id} 
              className="glass-card" 
              style={{ 
                padding: '20px', 
                display: 'flex', 
                flexDirection: 'column', 
                justify: 'space-between',
                gap: '16px',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Top Row: Category Badge & Protocol */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ 
                  fontSize: '0.78rem', 
                  fontWeight: '600', 
                  padding: '4px 10px', 
                  borderRadius: '6px', 
                  background: style.bg, 
                  border: `1px solid ${style.border}`, 
                  color: style.text,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <Sparkles size={12} /> {item.category}
                </span>

                <span style={{ 
                  fontSize: '0.78rem', 
                  fontFamily: 'var(--font-mono)',
                  color: item.protocol === 'HTTPS' ? '#34d399' : '#fbbf24',
                  background: 'rgba(0,0,0,0.3)',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  border: '1px solid var(--border-color)'
                }}>
                  {item.protocol}
                </span>
              </div>

              {/* URL Display */}
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  Origin: <strong style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>{item.domain}</strong>
                </div>

                <div style={{ 
                  background: 'rgba(0,0,0,0.4)', 
                  padding: '12px', 
                  borderRadius: 'var(--radius-md)', 
                  border: '1px solid var(--border-color)',
                  wordBreak: 'break-all',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.82rem',
                  color: '#38bdf8',
                  lineHeight: '1.4'
                }}>
                  {item.url}
                </div>
              </div>

              {/* Special Font Preview if Merriweather or font asset */}
              {item.category === 'Font CDN' && (
                <div style={{ 
                  padding: '10px 14px', 
                  background: 'rgba(255,255,255,0.03)', 
                  borderRadius: '6px', 
                  border: '1px dashed var(--border-color)',
                  fontSize: '1rem',
                  fontFamily: item.url.includes('merriweather') ? 'Merriweather, Georgia, serif' : 'sans-serif'
                }}>
                  Aa Bb Cc 123 • Merriweather Latin Typography
                </div>
              )}

              {/* Special Image Thumbnail Preview */}
              {item.type === 'Image / Icon' && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 12px', background: 'rgba(0,0,0,0.3)', borderRadius: '6px' }}>
                  <img src={fullUrl} alt="Asset Icon" style={{ width: '32px', height: '32px', objectFit: 'contain' }} onError={(e) => { e.target.style.display = 'none'; }} />
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Brand Favicon / Asset Media</span>
                </div>
              )}

              {/* Specifications & Notes */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '12px' }}>
                <div>
                  Hint: <code style={{ color: 'var(--text-primary)' }}>{item.hint}</code>
                </div>
                <div>
                  Est. Size: <strong style={{ color: 'var(--text-primary)' }}>{item.sizeEst}</strong>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button 
                  className="btn-secondary" 
                  onClick={() => handleCopy(item.url, item.id)}
                  style={{ flex: 1, padding: '8px 12px', fontSize: '0.82rem', justifyContent: 'center' }}
                >
                  {copiedId === item.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                  {copiedId === item.id ? 'Copied' : 'Copy Link'}
                </button>

                <a 
                  href={fullUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn-primary" 
                  style={{ padding: '8px 12px', fontSize: '0.82rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  Open <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
