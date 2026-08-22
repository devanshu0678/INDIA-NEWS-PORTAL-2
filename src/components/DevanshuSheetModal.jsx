import React, { useState } from 'react';
import { X, Database, Copy, Check, ExternalLink, ShieldCheck, Sparkles } from 'lucide-react';
import { devanshuSheetUrls } from '../data/indiaPortalData';

export default function DevanshuSheetModal({ isOpen, onClose, onNotify }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!isOpen) return null;

  const handleCopy = (url, id) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    onNotify('Copied URL to clipboard!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ backdropFilter: 'blur(10px)' }}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '850px', maxHeight: '85vh', overflowY: 'auto' }}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Database size={22} color="var(--accent-primary)" />
            <div>
              <h2>Devanshu Sain • Google Sheet Source Dataset</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Extracted Web Resources ({devanshuSheetUrls.length} items from India.com source analysis)</p>
            </div>
          </div>
          <button className="btn-icon" onClick={onClose} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div className="table-wrapper" style={{ marginTop: '10px' }}>
          <table className="sheet-table">
            <thead>
              <tr>
                <th style={{ width: '40px' }}>#</th>
                <th>URL / Asset Path</th>
                <th>Domain Origin</th>
                <th>Category</th>
                <th>Resource Hint</th>
                <th style={{ textAlign: 'right' }}>Copy</th>
              </tr>
            </thead>
            <tbody>
              {devanshuSheetUrls.map((item, index) => {
                const fullHref = item.url.startsWith('//') ? `https:${item.url}` : item.url;
                return (
                  <tr key={item.id}>
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
                      {index + 1}
                    </td>
                    <td className="url-cell">
                      <a href={fullHref} target="_blank" rel="noopener noreferrer">
                        {item.url}
                      </a>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: '500' }}>
                      {item.domain}
                    </td>
                    <td>
                      <span className="badge badge-purple" style={{ fontSize: '0.72rem' }}>
                        {item.type}
                      </span>
                    </td>
                    <td>
                      <code style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.06)', padding: '2px 6px', borderRadius: '4px' }}>
                        {item.hint}
                      </code>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn-icon" 
                        onClick={() => handleCopy(item.url, item.id)}
                        style={{ width: '30px', height: '30px', margin: '0 0 0 auto' }}
                      >
                        {copiedId === item.id ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '10px' }}>
          <div>DEVANSHU SAIN Sheet1 • Google Spreadsheets Export</div>
          <button className="btn-primary" onClick={onClose}>
            Close Data View
          </button>
        </div>
      </div>
    </div>
  );
}
