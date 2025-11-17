import React from 'react';
import './CategorySidebar.css';

const CategorySidebar = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <div className="category-sidebar">
      {categories.map((category) => (
        <div
          key={category._id}
          className={`sidebar-item ${selectedCategory === category.slug ? 'active' : ''}`}
          onClick={() => onSelectCategory(category.slug)}
        >
          <img src={category.icon || category.image} alt={category.name} className="sidebar-icon" />
          <span className="sidebar-text">{category.name}</span>
        </div>
      ))}
    </div>
  );
};

export default CategorySidebar;

