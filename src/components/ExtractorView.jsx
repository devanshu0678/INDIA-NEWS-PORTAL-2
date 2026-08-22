import React, { useState } from 'react';
import { Code2, Play, Sparkles, Check, FileText } from 'lucide-react';
import { parseHTMLSourceToUrls } from '../utils/urlAnalyzer';

export default function ExtractorView({ data, setData, onNotify, setActiveTab }) {
  const [htmlInput, setHtmlInput] = useState('');
  const [extractedCount, setExtractedCount] = useState(null);

  const sampleSnippet = `<link href="//fonts.gstatic.com" rel="dns-prefetch">
<link href="//fonts.gstatic.com" rel="preconnect" crossorigin>
<link href="//securepubads.g.doubleclick.net" rel="preconnect">
<link href="//cdn.izooto.com" rel="dns-prefetch">
<link rel="preload" href="https://static.india.com/wp-content/themes/icom/assets/css/inner-pages-common.min.css?v=2026082102" as="style">
<script src="https://static.india.com/wp-content/themes/icom/assets/js/main.min.js"></script>`;

  const handleExtract = () => {
    if (!htmlInput.trim()) {
      onNotify('Please paste HTML code or a list of URLs first!');
      return;
    }

    const newItems = parseHTMLSourceToUrls(htmlInput);
    if (newItems.length === 0) {
      onNotify('No valid links or URLs found in pasted text.');
      return;
    }

    // Merge without duplicates
    const existingUrls = new Set(data.map(d => d.url));
    const uniqueNewItems = newItems.filter(item => !existingUrls.has(item.url));

    setData([...data, ...uniqueNewItems]);
    setExtractedCount(uniqueNewItems.length);
    onNotify(`Extracted ${uniqueNewItems.length} new unique resource URLs!`);
  };

  const handleLoadSample = () => {
    setHtmlInput(sampleSnippet);
  };

  return (
    <div className="glass-card extractor-panel">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code2 size={20} color="#6366f1" /> Live HTML & Asset Extractor
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Paste raw website HTML source, n8n workflow output, or a list of URLs to extract & update the dataset.
          </p>
        </div>

        <button className="btn-secondary" onClick={handleLoadSample}>
          <FileText size={16} /> Load Sample Code
        </button>
      </div>

      <textarea
        className="extractor-textarea"
        placeholder="Paste your HTML source code here (e.g. <link href='...' />, <script src='...' />, or raw URL lines)..."
        value={htmlInput}
        onChange={(e) => setHtmlInput(e.target.value)}
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button className="btn-primary" onClick={handleExtract}>
          <Play size={16} /> Run Extraction & Append to Sheet
        </button>

        {extractedCount !== null && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#34d399', fontWeight: '600' }}>
            <Check size={18} /> Appended {extractedCount} new items! 
            <button 
              onClick={() => setActiveTab('sheet')}
              style={{ background: 'none', border: 'underline', color: 'var(--accent-primary)', cursor: 'pointer', marginLeft: '6px' }}
            >
              View Data Sheet &rarr;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
