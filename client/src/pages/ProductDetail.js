import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaStar, FaClock, FaChevronDown } from 'react-icons/fa';
import Header from '../components/Header';
import StickyCart from '../components/StickyCart';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (product && product.units && product.units.length > 0) {
      setSelectedUnit(product.units[0]);
    }
  }, [product]);

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/products/${id}`);
      setProduct(response.data);
    } catch (error) {
      console.error('Error fetching product:', error);
    }
  };

  const handleAddToCart = () => {
    if (selectedUnit) {
      addToCart(product._id, selectedUnit.unit, 1);
    }
  };

  if (!product) {
    return <div>Loading...</div>;
  }

  return (
    <div className="product-detail">
      <Header showSearch={false} showBack={true} />
      
      <div className="product-detail-content">
        <div className="product-image-section">
          <img src={product.images[0]} alt={product.name} className="main-product-image" />
          <div className="image-dots">
            {product.images.map((_, index) => (
              <span key={index} className={`dot ${index === 0 ? 'active' : ''}`}></span>
            ))}
          </div>
        </div>

        <div className="product-info-section">
          <div className="delivery-rating">
            <div className="delivery-info">
              <FaClock className="clock-icon" />
              <span>{product.deliveryTime}</span>
            </div>
            <div className="rating-info">
              <FaStar className="star-icon" />
              <span>{product.rating.toFixed(2)}</span>
              <span className="review-count">({(product.reviewCount / 1000).toFixed(2)} lac)</span>
            </div>
          </div>

          <div className="product-title-row">
            <h1 className="product-title">{product.name}</h1>
            {product.isVegetarian && (
              <div className="veg-indicator">
                <div className="veg-dot"></div>
              </div>
            )}
          </div>

          <div className="unit-selection">
            <h3 className="unit-title">Select Unit</h3>
            <div className="unit-buttons">
              {product.units.map((unit) => (
                <button
                  key={unit.unit}
                  className={`unit-btn ${selectedUnit?.unit === unit.unit ? 'selected' : ''}`}
                  onClick={() => setSelectedUnit(unit)}
                >
                  <div className="unit-text">{unit.unit}</div>
                  <div className="unit-price">₹{unit.price}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="view-details" onClick={() => setShowDetails(!showDetails)}>
            View product details
            <FaChevronDown className={`chevron ${showDetails ? 'up' : ''}`} />
          </div>

          {showDetails && (
            <div className="product-details">
              <p>{product.description}</p>
            </div>
          )}

          {product.brand && (
            <div className="brand-section">
              <div className="brand-logo">{product.brand}</div>
              <div className="brand-info">
                <span className="brand-name">{product.brand}</span>
                <span className="explore-link">Explore all products →</span>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="add-to-cart-bar">
        <div className="cart-bar-left">
          <div className="selected-unit">{selectedUnit?.unit}</div>
          <div className="selected-price">₹{selectedUnit?.price}</div>
          <div className="tax-info">Inclusive of all taxes</div>
        </div>
        <button className="add-to-cart-button" onClick={handleAddToCart}>
          Add to cart
        </button>
      </div>

      <StickyCart />
    </div>
  );
};

export default ProductDetail;

