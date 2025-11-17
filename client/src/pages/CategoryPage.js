import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import CategorySidebar from '../components/CategorySidebar';
import StickyCart from '../components/StickyCart';
import './CategoryPage.css';

const CategoryPage = () => {
  const { slug } = useParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(slug);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory && categories.length > 0) {
      fetchProducts();
    }
  }, [selectedCategory, categories]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      // Find category by slug to get categoryName
      const category = categories.find(cat => cat.slug === selectedCategory);
      if (category) {
        const response = await axios.get(`http://localhost:5000/api/products?category=${category.name}`);
        setProducts(response.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const selectedCategoryData = categories.find(cat => cat.slug === selectedCategory);
  const categoryName = selectedCategoryData?.name || selectedCategory;

  return (
    <div className="category-page">
      <Header showSearch={false} showBack={true} hideLocation={false} darkMode={false} showSearchIcon={true} />
      
      <h1 className="category-title">
        Buy {categoryName} online
      </h1>
      
      <div className="category-page-content">
        <CategorySidebar 
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />
        
        <div className="products-section">
          <div className="products-grid">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </div>
      </div>

      <div className="category-info-section">
        <h2 className="info-title">{categoryName}</h2>
        <div className="info-content">
          <p>
            {categoryName} plays a crucial role in modern cuisine, offering unique flavors, 
            nutritional benefits, and culinary versatility. From exotic fruits to specialty 
            vegetables, these items bring diversity to our plates and enhance our dining experiences.
          </p>
          <h3>Types</h3>
          <p>
            {categoryName} encompasses a wide variety of items, each with distinct characteristics 
            and uses. From fresh produce to processed goods, the category offers something for every 
            culinary need.
          </p>
          <h3>Benefits</h3>
          <p>
            Incorporating {categoryName} into your diet provides numerous health benefits, including 
            essential vitamins, minerals, and antioxidants that support overall well-being.
          </p>
          <h3>Nutritional Values</h3>
          <p>
            {categoryName} is rich in essential nutrients, providing a balanced combination of 
            vitamins, minerals, and dietary fiber that contribute to a healthy lifestyle.
          </p>
          <h3>Uses</h3>
          <p>
            {categoryName} can be used in various culinary applications, from main dishes to side 
            accompaniments, adding flavor and nutrition to your meals.
          </p>
          <h3>Storage</h3>
          <p>
            Proper storage of {categoryName} ensures freshness and extends shelf life. Follow 
            recommended storage guidelines to maintain quality and nutritional value.
          </p>
          <h3>Preparation</h3>
          <p>
            {categoryName} can be prepared in multiple ways, including raw consumption, cooking, 
            and processing, depending on the specific item and desired outcome.
          </p>
        </div>
      </div>

      <StickyCart />
    </div>
  );
};

export default CategoryPage;

