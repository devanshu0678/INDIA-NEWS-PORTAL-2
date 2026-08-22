import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Copy, 
  Trash2, 
  ExternalLink, 
  Plus, 
  Check, 
  Edit2,
  ArrowUpDown,
  RefreshCw
} from 'lucide-react';

export default function SheetView({ 
  data, 
  setData, 
  onOpenAddModal, 
  onNotify 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [domainFilter, setDomainFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [sortField, setSortField] = useState('id');
  const [sortAsc, setSortAsc] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editUrl, setEditUrl] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  // Extract unique domains & categories for filters
  const uniqueDomains = Array.from(new Set(data.map(d => d.domain)));
  const uniqueCategories = Array.from(new Set(data.map(d => d.category)));

  // Filter logic
  let filteredData = data.filter(item => {
    const matchesSearch = 
      item.url.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.domain.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.notes.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesDomain = domainFilter === 'ALL' || item.domain === domainFilter;
    const matchesCategory = categoryFilter === 'ALL' || item.category === categoryFilter;

    return matchesSearch && matchesDomain && matchesCategory;
  });

  // Sort logic
  filteredData.sort((a, b) => {
    let valA = a[sortField] || '';
    let valB = b[sortField] || '';
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();

    if (valA < valB) return sortAsc ? -1 : 1;
    if (valA > valB) return sortAsc ? 1 : -1;
    return 0;
  });

  const handleSort = (field) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  const handleCopyUrl = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    onNotify('Copied URL to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id));
    onNotify('Deleted row from spreadsheet.');
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditUrl(item.url);
  };

  const saveEdit = (id) => {
    setData(data.map(item => {
      if (item.id === id) {
        return {
          ...item,
          url: editUrl
        };
      }
      return item;
    }));
    setEditingId(null);
    onNotify('Updated URL row in spreadsheet.');
  };

  const getBadgeClass = (category) => {
    switch (category) {
      case 'Font CDN': return 'badge-purple';
      case 'CSS Stylesheet': return 'badge-cyan';
      case 'Ad Network': return 'badge-rose';
      case 'Push Notifications': return 'badge-amber';
      case 'Media CDN': return 'badge-emerald';
      default: return 'badge-purple';
    }
  };

  return (
    <div className="glass-card sheet-container">
      {/* Sheet Toolbar */}
      <div className="sheet-toolbar">
        <div className="search-box">
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search URLs, domains, or notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <Filter size={16} /> Filters:
          </div>
          <select 
            className="select-custom"
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
          >
            <option value="ALL">All Domains ({uniqueDomains.length})</option>
            {uniqueDomains.map(dom => (
              <option key={dom} value={dom}>{dom}</option>
            ))}
          </select>

          <select 
            className="select-custom"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">All Categories ({uniqueCategories.length})</option>
            {uniqueCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <button className="btn-secondary" onClick={onOpenAddModal} style={{ padding: '8px 14px' }}>
            <Plus size={16} /> Add Row
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="table-wrapper">
        <table className="sheet-table">
          <thead>
            <tr>
              <th style={{ width: '50px' }}>#</th>
              <th onClick={() => handleSort('url')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  URL / Asset Path <ArrowUpDown size={14} />
                </div>
              </th>
              <th onClick={() => handleSort('domain')} style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  Domain <ArrowUpDown size={14} />
                </div>
              </th>
              <th onClick={() => handleSort('category')} style={{ cursor: 'pointer' }}>Category</th>
              <th>Protocol</th>
              <th>Resource Hint</th>
              <th>Est. Size</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No matching URLs found in spreadsheet dataset.
                </td>
              </tr>
            ) : (
              filteredData.map((item, index) => {
                const fullHref = item.url.startsWith('//') ? `https:${item.url}` : item.url;
                return (
                  <tr key={item.id}>
                    <td style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                      {index + 1}
                    </td>

                    <td className="url-cell">
                      {editingId === item.id ? (
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <input 
                            type="text" 
                            value={editUrl}
                            onChange={(e) => setEditUrl(e.target.value)}
                            style={{ flex: 1, padding: '4px 8px', background: 'rgba(0,0,0,0.4)', border: '1px solid var(--accent-primary)', color: '#fff', borderRadius: '4px' }}
                          />
                          <button onClick={() => saveEdit(item.id)} style={{ background: 'var(--accent-emerald)', border: 'none', color: '#fff', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}>
                            <Check size={14} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <a href={fullHref} target="_blank" rel="noopener noreferrer" title={item.url}>
                            {item.url}
                          </a>
                          <a href={fullHref} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
                            <ExternalLink size={12} />
                          </a>
                        </div>
                      )}
                    </td>

                    <td style={{ fontWeight: '500', fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}>
                      {item.domain}
                    </td>

                    <td>
                      <span className={`badge ${getBadgeClass(item.category)}`}>
                        {item.category}
                      </span>
                    </td>

                    <td>
                      <span style={{ 
                        fontSize: '0.8rem', 
                        fontWeight: '500',
                        color: item.protocol === 'HTTPS' ? '#34d399' : '#fbbf24' 
                      }}>
                        {item.protocol}
                      </span>
                    </td>

                    <td>
                      <code style={{ fontSize: '0.78rem', padding: '2px 6px', background: 'rgba(255,255,255,0.06)', borderRadius: '4px' }}>
                        {item.hint}
                      </code>
                    </td>

                    <td style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                      {item.sizeEst}
                    </td>

                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '6px' }}>
                        <button 
                          className="btn-icon" 
                          onClick={() => handleCopyUrl(item.url, item.id)}
                          title="Copy URL"
                          style={{ width: '30px', height: '30px' }}
                        >
                          {copiedId === item.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                        </button>
                        <button 
                          className="btn-icon" 
                          onClick={() => startEdit(item)}
                          title="Edit Row"
                          style={{ width: '30px', height: '30px' }}
                        >
                          <Edit2 size={14} />
                        </button>
                        <button 
                          className="btn-icon" 
                          onClick={() => handleDelete(item.id)}
                          title="Delete Row"
                          style={{ width: '30px', height: '30px', color: '#f43f5e' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <div>Showing {filteredData.length} of {data.length} total rows</div>
        <div>Devanshu Sain Dataset • Sheet1</div>
      </div>
    </div>
  );
}
