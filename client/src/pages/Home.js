import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import StickyCart from '../components/StickyCart';
import './Home.css';

const Home = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  return (
    <div className="home">
      <Header />
      
      <div className="promo-banner">
        <div className="promo-content">
          <div className="promo-text">
            <h2>Cigarettes?</h2>
            <p>Order easily with the blinkit app</p>
            <button className="use-app-btn">Use app</button>
          </div>
          <div className="promo-image">
            {/* Placeholder for cigarette image */}
            <div className="promo-placeholder">🚬</div>
          </div>
        </div>
      </div>

      <div className="categories-section">
        <h2 className="section-title">Shop by category</h2>
        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard key={category._id} category={category} />
          ))}
        </div>
      </div>

      <StickyCart />
    </div>
  );
};

export default Home;

