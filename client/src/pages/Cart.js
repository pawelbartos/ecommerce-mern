import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTimes, FaClock, FaInfoCircle, FaArrowLeft } from 'react-icons/fa';
import axios from 'axios';
import './Cart.css';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, userId, updateCartItem, removeFromCart, getCartTotal } = useCart();
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    fetchCartItems();
  }, [cart]);

  const fetchCartItems = async () => {
    try {
      const items = [];
      for (const item of cart) {
        if (item.product && typeof item.product === 'object') {
          items.push({
            ...item,
            productData: item.product
          });
        } else {
          const response = await axios.get(`http://localhost:5000/api/products/${item.product}`);
          items.push({
            ...item,
            productData: response.data
          });
        }
      }
      setCartItems(items);
    } catch (error) {
      console.error('Error fetching cart items:', error);
    }
  };

  const calculateSavings = () => {
    return cartItems.reduce((total, item) => {
      const unit = item.productData?.units?.find(u => u.unit === item.unit);
      if (unit && unit.originalPrice) {
        return total + ((unit.originalPrice - unit.price) * item.quantity);
      }
      return total;
    }, 0);
  };

  const calculateItemsTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = item.price || (item.productData?.units?.find(u => u.unit === item.unit)?.price || 0);
      return total + (price * item.quantity);
    }, 0);
  };

  const deliveryCharge = 25;
  const handlingCharge = 2;
  const smallCartCharge = calculateItemsTotal() < 125 ? 20 : 0;
  const grandTotal = calculateItemsTotal() + deliveryCharge + handlingCharge + smallCartCharge;
  const savings = calculateSavings();

  const handleQuantityChange = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateCartItem(itemId, newQuantity);
    }
  };

  return (
    <div className="cart-page">
      <div className="cart-header">
        <FaArrowLeft className="back-icon" onClick={() => navigate(-1)} />
        <h1>My Cart</h1>
        <FaTimes className="close-icon" onClick={() => navigate(-1)} />
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <button onClick={() => navigate('/')} className="shop-now-btn">
            Shop Now
          </button>
        </div>
      ) : (
        <>
          {savings > 0 && (
            <div className="savings-banner">
              <span>Your total savings</span>
              <span className="savings-amount">₹{savings}</span>
            </div>
          )}

          <div className="delivery-info-card">
            <FaClock className="clock-icon" />
            <div>
              <div className="delivery-time-text">Delivery in 8 minutes</div>
              <div className="shipment-text">Shipment of {cartItems.length} items</div>
            </div>
          </div>

          <div className="cart-items">
            {cartItems.map((item) => {
              const unit = item.productData?.units?.find(u => u.unit === item.unit);
              const price = item.price || unit?.price || 0;
              const originalPrice = unit?.originalPrice;
              const productName = item.productData?.name || 'Product';
              const productImage = item.productData?.images?.[0] || '';

              return (
                <div key={item._id} className="cart-item">
                  <img src={productImage} alt={productName} className="cart-item-image" />
                  <div className="cart-item-details">
                    <div className="cart-item-name">{productName}</div>
                    <div className="cart-item-unit">{item.unit}</div>
                    <div className="cart-item-price-row">
                      <span className="cart-item-price">₹{price * item.quantity}</span>
                      {originalPrice && originalPrice > price && (
                        <span className="cart-item-original-price">₹{originalPrice * item.quantity}</span>
                      )}
                    </div>
                  </div>
                  <div className="quantity-selector">
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                      className="quantity-btn"
                    >
                      -
                    </button>
                    <span className="quantity-value">{item.quantity}</span>
                    <button
                      onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                      className="quantity-btn"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bill-details">
            <h3>Bill details</h3>
            <div className="bill-row">
              <span>Items total</span>
              <div className="bill-right">
                {savings > 0 && <span className="saved-text">Saved ₹{savings}</span>}
                <div>
                  {savings > 0 && (
                    <span className="strikethrough">₹{calculateItemsTotal() + savings}</span>
                  )}
                  <span> ₹{calculateItemsTotal()}</span>
                </div>
              </div>
            </div>
            <div className="bill-row">
              <span>
                Delivery charge
                <FaInfoCircle className="info-icon" />
              </span>
              <span>₹{deliveryCharge}</span>
            </div>
            <div className="bill-row">
              <span>
                Handling charge
                <FaInfoCircle className="info-icon" />
              </span>
              <span>₹{handlingCharge}</span>
            </div>
            {smallCartCharge > 0 && (
              <div className="bill-row">
                <span>
                  Small cart charge
                  <FaInfoCircle className="info-icon" />
                </span>
                <span>₹{smallCartCharge}</span>
              </div>
            )}
            <div className="bill-row grand-total">
              <span>Grand total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          {savings > 0 && (
            <div className="savings-banner-bottom">
              <span>Your total savings</span>
              <span className="savings-amount">₹{savings}</span>
            </div>
          )}

          {calculateItemsTotal() < 125 && (
            <div className="delivery-savings-hint">
              Shop for ₹{125 - calculateItemsTotal()} more to save ₹25 on delivery charge.
            </div>
          )}

          <div className="cancellation-policy">
            <h3>Cancellation Policy</h3>
            <p>
              Orders cannot be cancelled once packed for delivery. In case of unexpected delays,
              a refund will be provided, if applicable.
            </p>
          </div>

          <div className="checkout-bar">
            <div className="checkout-left">
              <div className="checkout-total">₹{grandTotal}</div>
              <div className="checkout-label">TOTAL</div>
            </div>
            <button className="checkout-btn" onClick={() => navigate('/login')}>
              Login to Proceed →
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;

