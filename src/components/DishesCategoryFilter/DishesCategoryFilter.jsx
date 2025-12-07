import React, { useEffect, useState } from 'react';
import { listMenuCategories } from '../../api';
import './DishesCategoryFilter.css';

const DishesCategoryFilter = ({
  onCategoryChange = () => {},
  onUploadClick = () => {},
  activeCategory = 'All',
}) => {
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'All');
  const [categories, setCategories] = useState([
    { name: 'All', display_name: 'All', dish_count: 0 },
  ]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState(null);

  useEffect(() => {
    if (activeCategory && activeCategory !== selectedCategory) {
      setSelectedCategory(activeCategory);
    }
  }, [activeCategory, selectedCategory]);

  // Fetch menu categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoriesLoading(true);
        setCategoriesError(null);
        
        const data = await listMenuCategories();
        
        // Handle different response formats
        let categoriesData = [];
        
        if (typeof data === 'string') {
          try {
            categoriesData = JSON.parse(data);
          } catch (e) {
            categoriesData = [];
          }
        } else if (Array.isArray(data)) {
          categoriesData = data;
        } else if (data && Array.isArray(data.items)) {
          categoriesData = data.items;
        } else if (data && Array.isArray(data.categories)) {
          categoriesData = data.categories;
        } else if (data && data.data && Array.isArray(data.data)) {
          categoriesData = data.data;
        } else {
          categoriesData = [];
        }
        
        // Add "All" category at the beginning
        const allCategory = { name: 'All', display_name: 'All', dish_count: 0 };
        setCategories([allCategory, ...categoriesData]);
      } catch (err) {
        console.error('Error fetching menu categories:', err);
        setCategoriesError(err.message || 'Failed to load categories');
        // Keep default categories on error
        setCategories([
          { name: 'All', display_name: 'All', dish_count: 0 },
        ]);
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  const handleUploadClick = () => {
    onUploadClick();
  };

  return (
    <div className="dishes-category-filter-container">
      <div className="dishes-category-buttons">
        {categoriesLoading && (
          <div style={{ padding: '10px', textAlign: 'center' }}>Loading categories...</div>
        )}
        {categoriesError && (
          <div style={{ padding: '10px', textAlign: 'center', color: 'red' }}>
            {categoriesError}
          </div>
        )}
        {!categoriesLoading && !categoriesError && categories.map((category) => (
          <button
            key={category.name}
            className={`dishes-category-button ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.name)}
          >
            {category.display_name || category.name}
            {category.dish_count !== undefined && category.dish_count > 0 && (
              <span style={{ marginLeft: '8px', fontSize: '0.85em', opacity: 0.7 }}>
                ({category.dish_count})
              </span>
            )}
          </button>
        ))}
      </div>
      <button className="upload-video-button" onClick={handleUploadClick}>
        Upload Video
      </button>
    </div>
  );
};

export default DishesCategoryFilter;
