import React, { useState } from 'react';
import { X, PlusCircle } from 'lucide-react';
import { extractDomain, detectCategory, detectProtocol } from '../utils/urlAnalyzer';

export default function AddRowModal({ isOpen, onClose, onAddRow }) {
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('CSS Stylesheet');
  const [hint, setHint] = useState('stylesheet');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    const domain = extractDomain(url);
    const autoCategory = category || detectCategory(url);
    const protocol = detectProtocol(url);

    const newRow = {
      id: Date.now(),
      url: url.trim(),
      domain: domain,
      category: autoCategory,
      type: autoCategory.includes('CSS') ? 'Stylesheet' : (autoCategory.includes('Font') ? 'Font' : 'Script'),
      protocol: protocol,
      hint: hint,
      security: protocol === 'HTTPS' ? 'Secure HTTPS' : 'Protocol-Relative',
      sizeEst: '~12 KB',
      status: 'Active',
      notes: notes.trim() || 'Manually added entry'
    };

    onAddRow(newRow);
    setUrl('');
    setNotes('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><PlusCircle size={20} color="var(--accent-primary)" /> Add New URL Entry</h2>
          <button className="btn-icon" onClick={onClose} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="form-group">
            <label>Asset URL / Path *</label>
            <input 
              type="text" 
              placeholder="e.g. https://static.india.com/assets/css/style.css or //fonts.gstatic.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              required
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="CSS Stylesheet">CSS Stylesheet</option>
                <option value="Font CDN">Font CDN</option>
                <option value="JS Script">JS Script</option>
                <option value="Ad Network">Ad Network</option>
                <option value="Push Notifications">Push Notifications</option>
                <option value="Media CDN">Media CDN</option>
                <option value="Analytics">Analytics</option>
              </select>
            </div>

            <div className="form-group">
              <label>Resource Hint</label>
              <select value={hint} onChange={(e) => setHint(e.target.value)}>
                <option value="stylesheet">stylesheet</option>
                <option value="preload">preload</option>
                <option value="preconnect">preconnect</option>
                <option value="dns-prefetch">dns-prefetch</option>
                <option value="script">script</option>
                <option value="icon">icon</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Notes / Context</label>
            <input 
              type="text" 
              placeholder="e.g. Critical component CSS file"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save to Data Sheet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
