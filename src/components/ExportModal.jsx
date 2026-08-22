import React, { useState } from 'react';
import { X, Download, Copy, Check, FileSpreadsheet, FileCode, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ExportModal({ isOpen, onClose, data, onNotify }) {
  const [format, setFormat] = useState('csv');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const generateExportContent = () => {
    if (format === 'csv') {
      const headers = ['URL', 'Domain', 'Category', 'Protocol', 'Hint', 'Notes'];
      const rows = data.map(d => [
        `"${d.url}"`,
        `"${d.domain}"`,
        `"${d.category}"`,
        `"${d.protocol}"`,
        `"${d.hint}"`,
        `"${d.notes.replace(/"/g, '""')}"`
      ].join(','));
      return [headers.join(','), ...rows].join('\n');
    }

    if (format === 'json') {
      return JSON.stringify(data, null, 2);
    }

    if (format === 'markdown') {
      let md = `# Devanshu Sain • HTML Source Analysis Dataset\n\n`;
      md += `| # | URL | Domain | Category | Protocol | Hint |\n`;
      md += `|---|---|---|---|---|---|\n`;
      data.forEach((d, i) => {
        md += `| ${i + 1} | \`${d.url}\` | ${d.domain} | ${d.category} | ${d.protocol} | ${d.hint} |\n`;
      });
      return md;
    }

    return '';
  };

  const handleDownload = () => {
    const content = generateExportContent();
    const mimeTypes = {
      csv: 'text/csv',
      json: 'application/json',
      markdown: 'text/markdown'
    };
    const extensions = {
      csv: 'csv',
      json: 'json',
      markdown: 'md'
    };

    const blob = new Blob([content], { type: mimeTypes[format] });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Devanshu_Sain_HTML_Analysis_${Date.now()}.${extensions[format]}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Confetti effect
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    onNotify(`Downloaded data report as .${extensions[format]}!`);
  };

  const handleCopy = () => {
    const content = generateExportContent();
    navigator.clipboard.writeText(content);
    setCopied(true);
    onNotify('Copied report content to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2><Download size={20} color="var(--accent-emerald)" /> Export Dataset</h2>
          <button className="btn-icon" onClick={onClose} style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button 
            className={`btn-secondary ${format === 'csv' ? 'active' : ''}`}
            onClick={() => setFormat('csv')}
            style={{ flex: 1, borderColor: format === 'csv' ? 'var(--accent-emerald)' : '' }}
          >
            <FileSpreadsheet size={16} color={format === 'csv' ? '#10b981' : ''} /> CSV Format
          </button>
          <button 
            className={`btn-secondary ${format === 'json' ? 'active' : ''}`}
            onClick={() => setFormat('json')}
            style={{ flex: 1, borderColor: format === 'json' ? 'var(--accent-cyan)' : '' }}
          >
            <FileCode size={16} color={format === 'json' ? '#06b6d4' : ''} /> JSON Object
          </button>
          <button 
            className={`btn-secondary ${format === 'markdown' ? 'active' : ''}`}
            onClick={() => setFormat('markdown')}
            style={{ flex: 1, borderColor: format === 'markdown' ? 'var(--accent-primary)' : '' }}
          >
            <FileText size={16} color={format === 'markdown' ? '#6366f1' : ''} /> Markdown Table
          </button>
        </div>

        <div className="form-group">
          <label>Report Preview ({data.length} rows)</label>
          <textarea 
            readOnly
            value={generateExportContent()}
            style={{
              height: '180px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              background: 'rgba(0,0,0,0.3)',
              color: 'var(--text-primary)',
              padding: '12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)'
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <button className="btn-secondary" onClick={handleCopy}>
            {copied ? <Check size={16} color="#10b981" /> : <Copy size={16} />} 
            {copied ? 'Copied!' : 'Copy Content'}
          </button>
          <button className="btn-primary" onClick={handleDownload}>
            <Download size={16} /> Download File
          </button>
        </div>
      </div>
    </div>
  );
}
