import React, { useState } from 'react';
import { Code, Copy, Check, Sparkles } from 'lucide-react';

export default function CodeSnippetsView({ data, onNotify }) {
  const [copied, setCopied] = useState(false);

  const generateHeadTags = () => {
    let lines = [];
    lines.push(`<!-- Devanshu Sain • Optimized HTML Head Resource Directives -->`);
    
    // Preconnects & DNS Prefetch
    const preconnects = data.filter(d => d.hint === 'preconnect' || d.hint === 'dns-prefetch');
    if (preconnects.length > 0) {
      lines.push(`\n<!-- DNS Prefetch & Resource Preconnects -->`);
      preconnects.forEach(p => {
        const rel = p.hint;
        lines.push(`<link rel="${rel}" href="${p.url}">`);
      });
    }

    // Preloads
    const preloads = data.filter(d => d.hint === 'preload');
    if (preloads.length > 0) {
      lines.push(`\n<!-- Priority Preloads -->`);
      preloads.forEach(p => {
        const asType = p.type === 'Font' ? 'as="font" type="font/woff2" crossorigin' : 'as="style"';
        lines.push(`<link rel="preload" href="${p.url}" ${asType}>`);
      });
    }

    // Stylesheets
    const styles = data.filter(d => d.hint === 'stylesheet' || (d.category === 'CSS Stylesheet' && d.hint !== 'preload'));
    if (styles.length > 0) {
      lines.push(`\n<!-- Stylesheets -->`);
      styles.forEach(s => {
        lines.push(`<link rel="stylesheet" href="${s.url}">`);
      });
    }

    // Scripts
    const scripts = data.filter(d => d.category.includes('Script') || d.category === 'Analytics');
    if (scripts.length > 0) {
      lines.push(`\n<!-- Scripts & Analytics -->`);
      scripts.forEach(sc => {
        lines.push(`<script src="${sc.url}" async></script>`);
      });
    }

    return lines.join('\n');
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateHeadTags());
    setCopied(true);
    onNotify('Copied HTML Head tags to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code size={20} color="var(--accent-primary)" /> Production HTML Head Code Snippet
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            Cleanly formatted HTML <code>&lt;head&gt;</code> code auto-generated from your inspected dataset.
          </p>
        </div>

        <button className="btn-primary" onClick={handleCopyCode}>
          {copied ? <Check size={16} color="#ffffff" /> : <Copy size={16} />}
          {copied ? 'Copied Code!' : 'Copy Code Snippet'}
        </button>
      </div>

      <pre style={{
        background: 'rgba(0,0,0,0.4)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
        color: '#38bdf8',
        fontFamily: 'var(--font-mono)',
        fontSize: '0.85rem',
        overflowX: 'auto',
        lineHeight: '1.6'
      }}>
        <code>{generateHeadTags()}</code>
      </pre>
    </div>
  );
}
