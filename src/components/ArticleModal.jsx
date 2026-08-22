import React, { useState } from 'react';
import { X, Heart, Share2, Bookmark, Clock, Eye, Check, User } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ArticleModal({ article, onClose, onNotify }) {
  const [likes, setLikes] = useState(article ? article.likes : 0);
  const [hasLiked, setHasLiked] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  if (!article) return null;

  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      onNotify('Liked this story!');
    } else {
      setLikes(likes - 1);
      setHasLiked(false);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    onNotify('Story URL copied to clipboard!');
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ backdropFilter: 'blur(12px)' }}>
      <div 
        className="modal-card" 
        onClick={(e) => e.stopPropagation()}
        style={{ 
          maxWidth: '820px', 
          maxHeight: '90vh', 
          overflowY: 'auto',
          padding: '0',
          borderRadius: 'var(--radius-xl)',
          position: 'relative'
        }}
      >
        {/* Modal Close Button */}
        <button 
          className="btn-icon" 
          onClick={onClose}
          style={{ 
            position: 'absolute', 
            top: '20px', 
            right: '20px', 
            zIndex: 10,
            background: 'rgba(0,0,0,0.6)', 
            borderColor: 'rgba(255,255,255,0.2)',
            color: '#fff'
          }}
        >
          <X size={18} />
        </button>

        {/* Hero Image */}
        <div style={{ position: 'relative', height: '320px', overflow: 'hidden' }}>
          <img 
            src={article.image} 
            alt={article.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          <div style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, transparent 40%, rgba(17,24,39,1) 100%)'
          }} />

          <div style={{ position: 'absolute', bottom: '20px', left: '28px', right: '28px' }}>
            <span className="badge badge-emerald" style={{ marginBottom: '8px' }}>
              {article.category}
            </span>
            <h1 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#fff', lineHeight: '1.3' }}>
              {article.title}
            </h1>
          </div>
        </div>

        {/* Story Body Content */}
        <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Metadata bar */}
          <div style={{ 
            display: 'flex', 
            justify: 'space-between', 
            alignItems: 'center', 
            borderBottom: '1px solid var(--border-color)', 
            paddingBottom: '16px',
            flexWrap: 'wrap',
            gap: '12px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--gradient-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
                {article.author[0]}
              </div>
              <div>
                <div style={{ fontWeight: '600', color: 'var(--text-primary)', fontSize: '0.92rem' }}>{article.author}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{article.authorRole} • {article.date}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <button 
                className="btn-secondary" 
                onClick={handleLike}
                style={{ padding: '8px 14px', fontSize: '0.85rem', color: hasLiked ? '#f43f5e' : '' }}
              >
                <Heart size={16} fill={hasLiked ? '#f43f5e' : 'none'} /> {likes}
              </button>

              <button className="btn-secondary" onClick={handleShare} style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                {copiedShare ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
                {copiedShare ? 'Copied' : 'Share'}
              </button>
            </div>
          </div>

          {/* Article Full HTML Body */}
          <div 
            style={{ 
              fontSize: '1.05rem', 
              lineHeight: '1.8', 
              color: 'var(--text-primary)',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* Footer Navigation */}
          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Verified News Article • {article.readTime}
            </div>
            <button className="btn-primary" onClick={onClose}>
              Close Story
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
