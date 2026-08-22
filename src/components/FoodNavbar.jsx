import React from 'react';
import { Utensils, Phone, Clock, ShoppingBag } from 'lucide-react';

export default function FoodNavbar({ activeCategory, onSelectCategory }) {
  return (
    <nav className="cafe-nav">
      <div className="brand-title">
        <div className="brand-icon">
          🍔
        </div>
        <div className="brand-text">
          <h2>The Foodland Cafe</h2>
          <p>Fresh Fast Food • Ready in 15-20 Mins</p>
        </div>
      </div>

      <ul className="nav-links">
        <li>
          <a className={`nav-link ${activeCategory === 'all' ? 'active' : ''}`} onClick={() => onSelectCategory('all')}>
            Home
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeCategory === 'burger' ? 'active' : ''}`} onClick={() => onSelectCategory('burger')}>
            🍔 Burgers
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeCategory === 'momos' ? 'active' : ''}`} onClick={() => onSelectCategory('momos')}>
            🥟 Momos
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeCategory === 'pizza' ? 'active' : ''}`} onClick={() => onSelectCategory('pizza')}>
            🍕 Pizzas
          </a>
        </li>
        <li>
          <a className={`nav-link ${activeCategory === 'combo' ? 'active' : ''}`} onClick={() => onSelectCategory('combo')}>
            🔥 Combos
          </a>
        </li>
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <a 
          href="tel:+918442004815" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '8px', 
            color: 'var(--primary-coral)', 
            textDecoration: 'none',
            fontSize: '0.88rem',
            fontWeight: '600' 
          }}
        >
          <Phone size={16} /> +91 8442004815
        </a>
      </div>
    </nav>
  );
}
