import React from 'react';
import { Phone, MapPin, Clock, Heart } from 'lucide-react';

export default function FoodFooter() {
  return (
    <footer className="cafe-footer">
      <h3>🍔 The Foodland Cafe</h3>
      <p>Fresh Fast Food • Ready in 15-20 Minutes</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', fontSize: '0.88rem', color: 'var(--text-sub)', marginTop: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Clock size={16} color="var(--primary-coral)" /> Opening Hours: 11:00 AM - 11:00 PM
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <MapPin size={16} color="var(--primary-coral)" /> Express Delivery within 5 km
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Phone size={16} color="var(--primary-coral)" /> Hotline: +91 8442004815
        </div>
      </div>

      <div style={{ borderTop: '1px solid var(--border-glass)', width: '100%', maxWidth: '800px', paddingTop: '16px', marginTop: '12px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
        © 2026 The Foodland Cafe. All rights reserved. Made with <Heart size={12} color="#ff512f" fill="#ff512f" style={{ display: 'inline' }} /> for food lovers.
      </div>
    </footer>
  );
}
