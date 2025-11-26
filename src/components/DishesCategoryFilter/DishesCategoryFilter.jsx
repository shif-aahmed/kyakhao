import React, { useEffect, useState } from 'react';
import './DishesCategoryFilter.css';
import { listMenuCategories } from '../../api';

const defaultCategory = {
  name: 'All',
  display_name: 'All',
  dish_count: 0,
};

const DishesCategoryFilter = ({
  onCategoryChange = () => {},
  onUploadClick = () => {},
  activeCategory = 'All',
}) => {
  const [categories, setCategories] = useState([defaultCategory]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(activeCategory || 'All');

  useEffect(() => {
    if (activeCategory && activeCategory !== selectedCategory) {
      setSelectedCategory(activeCategory);
    }
  }, [activeCategory, selectedCategory]);

  useEffect(() => {
    let isMounted = true;

    const loadCategories = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await listMenuCategories();
        if (!isMounted) return;

        const payload = Array.isArray(result)
          ? result
          : Array.isArray(result?.items)
            ? result.items
            : Array.isArray(result?.data)
              ? result.data
              : Array.isArray(result?.categories)
                ? result.categories
                : [];

        const normalized = payload
          .map((category) => {
            const name = category.name || category.category_name || '';
            if (!name) return null;

            return {
              name,
              display_name: category.display_name || category.label || name,
              dish_count: typeof category.dish_count === 'number' ? category.dish_count : 0,
              description: category.description || '',
            };
          })
          .filter(Boolean);

        const totalDishes = normalized.reduce(
          (sum, cat) => sum + (cat.dish_count || 0),
          0
        );

        setCategories([{ ...defaultCategory, dish_count: totalDishes }, ...normalized]);
      } catch (loadError) {
        console.error('Unable to load menu categories:', loadError);
        if (!isMounted) return;
        setCategories([{ ...defaultCategory, dish_count: 0 }]);
        setError('Unable to load categories at this time.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    onCategoryChange(category);
  };

  const handleUploadClick = () => {
    onUploadClick();
  };

  const visibleCategories = categories.length ? categories : [defaultCategory];

  return (
    <div className="dishes-category-filter-container">
      <div className="dishes-category-buttons">
        {loading && <span className="category-loading">Loading categories...</span>}
        {error && <span className="category-error">{error}</span>}
        {visibleCategories.map((category) => (
          <button
            key={category.name}
            className={`dishes-category-button ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.name)}
          >
            {category.display_name} ({category.dish_count ?? 0})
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
