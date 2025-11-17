import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [userId, setUserId] = useState(localStorage.getItem('userId') || null);

  useEffect(() => {
    if (userId) {
      fetchCart();
    }
  }, [userId]);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`http://localhost:5000/api/cart/${userId}`);
      setCart(response.data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (productId, unit, quantity = 1) => {
    if (!userId) {
      // Store in localStorage for guest users
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const existingItem = guestCart.find(
        item => item.productId === productId && item.unit === unit
      );
      
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        guestCart.push({ productId, unit, quantity });
      }
      
      localStorage.setItem('guestCart', JSON.stringify(guestCart));
      await fetchCart();
      return;
    }

    try {
      await axios.post(`http://localhost:5000/api/cart/${userId}`, {
        productId,
        unit,
        quantity
      });
      await fetchCart();
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const updateCartItem = async (itemId, quantity) => {
    if (!userId) {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const item = guestCart.find(item => item.id === itemId);
      if (item) {
        item.quantity = quantity;
        localStorage.setItem('guestCart', JSON.stringify(guestCart));
        await fetchCart();
      }
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/cart/${userId}/${itemId}`, {
        quantity
      });
      await fetchCart();
    } catch (error) {
      console.error('Error updating cart:', error);
    }
  };

  const removeFromCart = async (itemId) => {
    if (!userId) {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      const filtered = guestCart.filter(item => item.id !== itemId);
      localStorage.setItem('guestCart', JSON.stringify(filtered));
      await fetchCart();
      return;
    }

    try {
      await axios.delete(`http://localhost:5000/api/cart/${userId}/${itemId}`);
      await fetchCart();
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const getCartTotal = () => {
    if (!userId) {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      return guestCart.reduce((total, item) => total + (item.price * item.quantity), 0);
    }
    return cart.reduce((total, item) => {
      const price = item.price || (item.product?.units?.find(u => u.unit === item.unit)?.price || 0);
      return total + (price * item.quantity);
    }, 0);
  };

  const getCartItemCount = () => {
    if (!userId) {
      const guestCart = JSON.parse(localStorage.getItem('guestCart') || '[]');
      return guestCart.reduce((count, item) => count + item.quantity, 0);
    }
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        userId,
        setUserId,
        addToCart,
        updateCartItem,
        removeFromCart,
        getCartTotal,
        getCartItemCount,
        fetchCart
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

