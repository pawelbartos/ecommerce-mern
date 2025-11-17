import React from 'react';
import { useNavigate } from 'react-router-dom';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/category/${category.slug}`);
  };

  return (
    <div className="category-card" onClick={handleClick}>
      <div className="category-image-container">
        <img src={category.image} alt={category.name} className="category-image" />
      </div>
      <div className="category-name">{category.name}</div>
    </div>
  );
};

export default CategoryCard;

