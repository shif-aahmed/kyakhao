import React, { useEffect, useMemo, useState } from 'react';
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
        // Static front-end data replacing API
        const result = {
          categories: [
            {
              name: 'appetizers',
              display_name: 'Appetizers',
              description: 'Start your meal with delicious starters.',
              dishes: [
                {
                  id: 1,
                  name: 'Garlic Bread',
                  price: 6,
                  description: 'Toasted bread with garlic butter.',
                  rating: 4.5,
                  image: 'https://images.unsplash.com/photo-1604908176997-4317c4b2d08c?w=500',
                },
                {
                  id: 2,
                  name: 'Bruschetta',
                  price: 7,
                  description: 'Grilled bread with tomatoes and basil.',
                  rating: 4.6,
                  image: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=500',
                },
                {
                  id: 3,
                  name: 'Stuffed Mushrooms',
                  price: 8,
                  description: 'Mushrooms stuffed with cheese and herbs.',
                  rating: 4.4,
                },
                {
                  id: 4,
                  name: 'Mozzarella Sticks',
                  price: 9,
                  description: 'Crispy fried mozzarella with marinara.',
                  rating: 4.7,
                },
              ],
            },
            {
              name: 'main_course',
              display_name: 'Main Course',
              description: 'Hearty and satisfying dishes.',
              dishes: [
                {
                  id: 5,
                  name: 'Grilled Salmon',
                  price: 22,
                  description: 'Fresh salmon with lemon butter sauce.',
                  rating: 4.8,
                  image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500',
                },
                {
                  id: 6,
                  name: 'Chicken Alfredo',
                  price: 18,
                  description: 'Creamy Alfredo pasta with grilled chicken.',
                  rating: 4.6,
                },
                {
                  id: 7,
                  name: 'Steak Frites',
                  price: 25,
                  description: 'Grilled steak served with crispy fries.',
                  rating: 4.7,
                },
                {
                  id: 8,
                  name: 'Vegetable Stir Fry',
                  price: 15,
                  description: 'Seasonal vegetables with soy ginger sauce.',
                  rating: 4.3,
                },
              ],
            },
            {
              name: 'desserts',
              display_name: 'Desserts',
              description: 'Sweet treats to finish your meal.',
              dishes: [
                {
                  id: 9,
                  name: 'Chocolate Lava Cake',
                  price: 10,
                  description: 'Warm chocolate cake with molten center.',
                  rating: 4.9,
                  image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500',
                },
                {
                  id: 10,
                  name: 'Cheesecake',
                  price: 9,
                  description: 'Classic cheesecake with berry topping.',
                  rating: 4.7,
                },
                {
                  id: 11,
                  name: 'Tiramisu',
                  price: 9,
                  description: 'Italian coffee-flavored dessert.',
                  rating: 4.8,
                },
              ],
            },
          ],
        };

        if (!isActive) return;

        const categories = Array.isArray(result?.categories)
          ? result.categories
          : Array.isArray(result)
          ? result
          : [];

        setMenuData({
          categories,
          total_categories: result?.total_categories ?? categories.length,
          total_dishes:
            result?.total_dishes ??
            categories.reduce(
              (sum, category) =>
                sum + (Array.isArray(category.dishes) ? category.dishes.length : 0),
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
      dishes:
        menuData.total_dishes ??
        categories.reduce(
          (sum, category) =>
            sum + (Array.isArray(category.dishes) ? category.dishes.length : 0),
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
                              <span className="menu-dish-price">
                                {formatPrice(dish.price)}
                              </span>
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