import React, { useEffect, useMemo, useState } from 'react';
import { getCompleteMenuWithCategories } from '../../api';
import './MenuOverview.css';

const MenuOverview = () => {
  const [menuData, setMenuData] = useState({ categories: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const loadMenu = async () => {
      setLoading(true);
      setError('');

      try {
        const result = await getCompleteMenuWithCategories(true);
        if (!isActive) return;

        const categories = Array.isArray(result?.categories)
          ? result.categories
          : Array.isArray(result)
            ? result
            : [];

        setMenuData({
          categories,
          total_categories: result?.total_categories ?? categories.length,
          total_dishes: result?.total_dishes ?? categories.reduce(
            (sum, category) => sum + (Array.isArray(category.dishes) ? category.dishes.length : 0),
            0
          ),
        });
      } catch (fetchError) {
        if (!isActive) return;
        console.error('Menu overview Load error:', fetchError);
        setError('Unable to load the complete menu right now.');
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadMenu();

    return () => {
      isActive = false;
    };
  }, []);

  const categories = menuData.categories || [];

  const summary = useMemo(() => {
    return {
      categories: menuData.total_categories ?? categories.length,
      dishes: menuData.total_dishes ?? categories.reduce(
        (sum, category) => sum + (Array.isArray(category.dishes) ? category.dishes.length : 0),
        0
      ),
    };
  }, [menuData, categories]);

  const formatPrice = (price) => {
    if (price === undefined || price === null || price === '') return '';
    if (typeof price === 'number') {
      return `$${price.toFixed(2)}`;
    }
    return price;
  };

  return (
    <section className="menu-overview-section">
      <div className="menu-overview-header">
        <div>
          <h2>Complete Menu</h2>
          <p>Browse every shortcut-style category and the dishes that define them.</p>
        </div>
        <div className="menu-overview-summary">
          <span>{summary.categories} categories</span>
          <span>{summary.dishes} dishes</span>
        </div>
      </div>

      {loading && <p className="menu-overview-status">Loading the complete menu…</p>}
      {error && <p className="menu-overview-status error">{error}</p>}

      {!loading && !error && categories.length === 0 && (
        <p className="menu-overview-status">No menu categories found.</p>
      )}

      {!loading && !error && categories.length > 0 && (
        <div className="menu-categories-grid">
          {categories.map((category) => {
            const dishes = Array.isArray(category.dishes) ? category.dishes : [];
            const previewDishes = dishes.slice(0, 4);

            return (
              <article key={category.name} className="menu-category-card">
                <header className="menu-category-header">
                  <div>
                    <h3>{category.display_name || category.name}</h3>
                    {category.description && (
                      <p className="menu-category-description">{category.description}</p>
                    )}
                  </div>
                  <span className="menu-category-count">
                    {category.dish_count ?? dishes.length} dishes
                  </span>
                </header>

                {previewDishes.length === 0 ? (
                  <p className="menu-overview-status">No dishes listed yet.</p>
                ) : (
                  <div className="menu-category-dishes">
                    {previewDishes.map((dish) => {
                      // Map image fields from API (similar to FoodGrid)
                      const dishImage = dish.image || dish.image_url || dish.photo || null;
                      
                      return (
                        <article key={dish.id || dish.name} className="menu-dish-item">
                          {dishImage && (
                            <div className="menu-dish-image">
                              <img src={dishImage} alt={dish.name || 'Dish'} />
                            </div>
                          )}
                          <div className="menu-dish-title-row">
                            <h4>{dish.name}</h4>
                            {formatPrice(dish.price) && (
                              <span className="menu-dish-price">{formatPrice(dish.price)}</span>
                            )}
                          </div>
                          {dish.description && (
                            <p className="menu-dish-description">{dish.description}</p>
                          )}
                          <div className="menu-dish-meta">
                            {dish.rating !== undefined && (
                              <span className="menu-dish-rating">⭐ {dish.rating}</span>
                            )}
                            {dish.cuisine_id && (
                              <span className="menu-dish-meta-pill">Cuisine</span>
                            )}
                            {dish.restaurant_id && (
                              <span className="menu-dish-meta-pill">Restaurant</span>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default MenuOverview;


