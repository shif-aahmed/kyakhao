import React, { useEffect, useState } from 'react';
import './DishesCategoryFilter.css';

const staticCategories = [
  { name: 'All', display_name: 'All', dish_count: 0 },
  { name: 'Reviews', display_name: 'Reviews', dish_count: 0 },
  { name: 'Recipes', display_name: 'Recipes', dish_count: 0 },
  { name: 'Travel', display_name: 'Travel', dish_count: 0 },
  { name: 'Culture', display_name: 'Culture', dish_count: 0 },
  { name: 'Trending', display_name: 'Trending', dish_count: 0 },
];

const DishesCategoryFilter = ({
  onCategoryChange = () => {},
  onUploadClick = () => {},
  activeCategory = 'All',
}) => {
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'All');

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
        {staticCategories.map((category) => (
          <button
            key={category.name}
            className={`dishes-category-button ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.name)}
          >
            {category.display_name}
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
