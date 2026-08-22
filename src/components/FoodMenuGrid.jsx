import React, { useState } from 'react';
import { Star, ShoppingBag, Flame, Sparkles } from 'lucide-react';
import Swal from 'sweetalert2';

export default function FoodMenuGrid({ items, onOrderClick }) {
  // Store selected pizza sizes for cards: { itemId: selectedPrice }
  const [selectedSizes, setSelectedSizes] = useState({});

  const handleSizeChange = (itemId, price, sizeName) => {
    setSelectedSizes(prev => ({
      ...prev,
      [itemId]: { price: Number(price), sizeName }
    }));
  };

  const handleOrderBtn = (item) => {
    if (item.hasSizes) {
      const selected = selectedSizes[item.id];
      if (!selected || !selected.price) {
        Swal.fire({
          icon: 'warning',
          title: 'Select Pizza Size',
          text: 'Please choose your pizza size first 🍕',
          confirmButtonColor: '#ff512f',
          background: '#161b26',
          color: '#ffffff'
        });
        return;
      }
      onOrderClick(item.name, selected.price, selected.sizeName);
    } else {
      onOrderClick(item.name, item.price, '');
    }
  };

  return (
    <div className="menu-grid">
      {items.map((item) => {
        const isCombo = item.isCombo;
        const currentSize = selectedSizes[item.id];
        const displayPrice = item.hasSizes ? (currentSize ? currentSize.price : item.price) : item.price;

        return (
          <div key={item.id} className={`food-card ${isCombo ? 'combo-special' : ''}`}>
            {/* Food Image */}
            <div className="card-img-wrapper">
              <img src={item.image} alt={item.name} loading="lazy" />
              <span className="badge-tag">{item.badge}</span>
              <div className="rating-tag">
                <Star size={12} fill="#ffd700" color="#ffd700" /> {item.rating} ({item.reviews})
              </div>
            </div>

            {/* Card Body */}
            <div className="card-body">
              <h3>{item.name}</h3>
              <p className="card-desc">{item.description}</p>

              {/* Combo Special Item List */}
              {isCombo && item.comboItems && (
                <div className="combo-items-list">
                  <div style={{ fontWeight: '700', textTransform: 'uppercase', fontSize: '0.75rem', marginBottom: '2px' }}>
                    🎁 Combo Includes:
                  </div>
                  {item.comboItems.map((c, i) => (
                    <div key={i}>{c}</div>
                  ))}
                </div>
              )}

              {/* Pizza Size Select Dropdown */}
              {item.hasSizes && item.sizes && (
                <div style={{ marginTop: '4px' }}>
                  <select 
                    className="select-size"
                    onChange={(e) => {
                      const idx = e.target.selectedIndex;
                      const sizeName = e.target.options[idx].text;
                      handleSizeChange(item.id, e.target.value, sizeName);
                    }}
                    defaultValue=""
                  >
                    <option value="" disabled hidden>Select Pizza Size 🍕</option>
                    {item.sizes.map((s, idx) => (
                      <option key={idx} value={s.price}>
                        {s.name} - ₹{s.price}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Card Footer */}
            <div className="card-footer">
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Price</div>
                <div className="price-text">
                  {displayPrice === 0 ? 'On MRP' : `₹${displayPrice}`}
                </div>
              </div>

              <button 
                className="order-btn-custom"
                onClick={() => handleOrderBtn(item)}
              >
                <ShoppingBag size={16} /> Order Now
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
