import React from 'react';
import { foodCategories } from '../data/foodlandData';

export default function FoodCategoryNav({ activeCategory, onSelectCategory }) {
  return (
    <div className="category-nav">
      {foodCategories.map((cat) => (
        <button
          key={cat.id}
          className={`category-btn ${activeCategory === cat.id ? 'active' : ''}`}
          onClick={() => onSelectCategory(cat.id)}
        >
          <span>{cat.icon}</span>
          <span>{cat.name}</span>
        </button>
      ))}
    </div>
  );
}
