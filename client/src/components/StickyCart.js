import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaShoppingCart } from 'react-icons/fa';
import './StickyCart.css';

const StickyCart = () => {
  const navigate = useNavigate();
  const { getCartTotal, getCartItemCount } = useCart();

  const itemCount = getCartItemCount();
  const total = getCartTotal();

  if (itemCount === 0) return null;

  return (
    <div className="sticky-cart" onClick={() => navigate('/cart')}>
      <div className="cart-info">
        <FaShoppingCart className="cart-icon" />
        <div className="cart-details">
          <div className="cart-items-count">{itemCount} items</div>
          <div className="cart-total">₹ {total}</div>
        </div>
      </div>
      <button className="view-cart-btn">
        View Cart →
      </button>
    </div>
  );
};

export default StickyCart;

