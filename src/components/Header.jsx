import React from 'react';
import { 
  LayoutGrid, 
  Table, 
  Code2, 
  ShieldCheck, 
  PlusCircle, 
  Download, 
  Sun, 
  Moon, 
  Sparkles,
  Server,
  Activity,
  Code,
  Globe
} from 'lucide-react';

export default function Header({ 
  activeTab, 
  setActiveTab, 
  totalCount, 
  onOpenAddModal, 
  onOpenExportModal,
  theme,
  setTheme
}) {
  return (
    <header className="glass-card header-bar">
      <div className="brand-section">
        <div className="brand-logo" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)' }}>
          <Globe size={24} />
        </div>
        <div className="brand-title-group">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1>AssetPulse Pro • Source Intelligence</h1>
            <span className="badge badge-emerald" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Sparkles size={12} /> Enterprise Inspector
            </span>
          </div>
          <p>Extracted Website Assets, CDN Origins & Performance Audit ({totalCount} Resources)</p>
        </div>
      </div>

      <nav className="nav-pills" style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <button 
          className={`nav-btn ${activeTab === 'cards' ? 'active' : ''}`}
          onClick={() => setActiveTab('cards')}
        >
          <LayoutGrid size={16} /> Asset Cards
        </button>
        <button 
          className={`nav-btn ${activeTab === 'clusters' ? 'active' : ''}`}
          onClick={() => setActiveTab('clusters')}
        >
          <Server size={16} /> Domain Clusters
        </button>
        <button 
          className={`nav-btn ${activeTab === 'waterfall' ? 'active' : ''}`}
          onClick={() => setActiveTab('waterfall')}
        >
          <Activity size={16} /> Load Waterfall
        </button>
        <button 
          className={`nav-btn ${activeTab === 'snippets' ? 'active' : ''}`}
          onClick={() => setActiveTab('snippets')}
        >
          <Code size={16} /> HTML Code
        </button>
        <button 
          className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <ShieldCheck size={16} /> Analytics & Audit
        </button>
        <button 
          className={`nav-btn ${activeTab === 'sheet' ? 'active' : ''}`}
          onClick={() => setActiveTab('sheet')}
        >
          <Table size={16} /> Sheet Grid
        </button>
      </nav>

      <div className="header-actions">
        <button className="btn-secondary" onClick={onOpenAddModal}>
          <PlusCircle size={16} /> Add Asset
        </button>
        <button className="btn-primary" onClick={onOpenExportModal}>
          <Download size={16} /> Export Data
        </button>
        <button 
          className="btn-icon" 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
}
