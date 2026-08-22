import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Clock, Heart, BookOpen, User, ArrowRight } from 'lucide-react';

export default function HeroCarousel({ articles, onSelectArticle }) {
  const featured = articles.filter(a => a.isFeatured);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const activeArticle = featured[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? featured.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  if (!activeArticle) return null;

  return (
    <div className="glass-card" style={{
      position: 'relative',
      borderRadius: 'var(--radius-xl)',
      overflow: 'hidden',
      minHeight: '460px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'flex-end',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
    }}>
      {/* Background Image with Overlay Gradient */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `linear-gradient(180deg, rgba(11,15,25,0.2) 0%, rgba(11,15,25,0.95) 85%), url(${activeArticle.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transition: 'background-image 0.6s ease-in-out',
        zIndex: 1
      }} />

      {/* Content Overlay */}
      <div style={{
        position: 'relative',
        zIndex: 2,
        padding: '36px',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        maxWidth: '850px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="badge badge-emerald" style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
            🔥 FEATURED COVERAGE
          </span>
          <span className="badge badge-purple" style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
            {activeArticle.category}
          </span>
          <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={14} /> {activeArticle.timeAgo}
          </span>
        </div>

        <h1 style={{
          fontSize: '2.2rem',
          fontWeight: '800',
          lineHeight: '1.25',
          color: '#ffffff',
          letterSpacing: '-0.02em',
          textShadow: '0 2px 10px rgba(0,0,0,0.5)'
        }}>
          {activeArticle.title}
        </h1>

        <p style={{
          fontSize: '1rem',
          color: '#e2e8f0',
          lineHeight: '1.5',
          maxLines: 2,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {activeArticle.summary}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginTop: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'var(--gradient-brand)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700' }}>
              {activeArticle.author[0]}
            </div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#fff' }}>{activeArticle.author}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{activeArticle.authorRole}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              className="btn-primary" 
              onClick={() => onSelectArticle(activeArticle)}
              style={{ padding: '12px 24px', fontSize: '0.95rem' }}
            >
              <BookOpen size={18} /> Read Full Story <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div style={{
        position: 'absolute',
        top: '24px',
        right: '24px',
        zIndex: 3,
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <button 
          className="btn-icon" 
          onClick={handlePrev}
          style={{ background: 'rgba(0,0,0,0.6)', borderColor: 'rgba(255,255,255,0.2)', width: '40px', height: '40px' }}
        >
          <ChevronLeft size={20} />
        </button>
        <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: '600', padding: '0 8px' }}>
          {currentIndex + 1} / {featured.length}
        </div>
        <button 
          className="btn-icon" 
          onClick={handleNext}
          style={{ background: 'rgba(0,0,0,0.6)', borderColor: 'rgba(255,255,255,0.2)', width: '40px', height: '40px' }}
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
}
