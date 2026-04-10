import React, { useEffect, useState } from 'react';
import './DishesCategoryFilter.css';

const DishesCategoryFilter = ({
  onCategoryChange = () => {},
  onUploadClick = () => {},
  activeCategory = 'All',
}) => {
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'All');

  const [categories, setCategories] = useState([
    { name: 'All', display_name: 'All', dish_count: 0 },
    { name: 'Pizza', display_name: 'Pizza', dish_count: 12 },
    { name: 'Burgers', display_name: 'Burgers', dish_count: 8 },
    { name: 'Pasta', display_name: 'Pasta', dish_count: 6 },
    { name: 'Desserts', display_name: 'Desserts', dish_count: 5 },
    { name: 'Drinks', display_name: 'Drinks', dish_count: 7 }
  ]);

  const [categoriesLoading, setCategoriesLoading] = useState(false);
  const [categoriesError, setCategoriesError] = useState(null);

  useEffect(() => {
    if (activeCategory && activeCategory !== selectedCategory) {
      setSelectedCategory(activeCategory);
    }
  }, [activeCategory, selectedCategory]);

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