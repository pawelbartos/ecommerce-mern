import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const defaultUnit = product.units && product.units.length > 0 ? product.units[0] : null;
  const defaultPrice = defaultUnit ? defaultUnit.price : 0;
  const originalPrice = defaultUnit ? defaultUnit.originalPrice : null;
  
  const discount = originalPrice && originalPrice > defaultPrice 
    ? Math.round(((originalPrice - defaultPrice) / originalPrice) * 100) 
    : 0;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (defaultUnit) {
      addToCart(product._id, defaultUnit.unit, 1);
    }
  };

  const handleCardClick = () => {
    navigate(`/product/${product._id}`);
  };

  return (
    <div className="product-card" onClick={handleCardClick}>
      {discount > 0 && (
        <div className="discount-badge">{discount}% OFF</div>
      )}
      <img src={product.images[0]} alt={product.name} className="product-image" />
      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-container">
          {originalPrice && originalPrice > defaultPrice && (
            <span className="product-original-price">₹{originalPrice}</span>
          )}
          <span className="product-price">₹{defaultPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

