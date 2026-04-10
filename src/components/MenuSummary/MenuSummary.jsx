import React, { useEffect, useState } from 'react';
import './MenuSummary.css';

const MenuSummary = () => {
  const [summary, setSummary] = useState({
    categories: [],
    total_categories: 0,
    total_dishes: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isActive = true;

    const fetchSummary = async () => {
      setLoading(true);
      setError('');

      try {
        // Static front-end data (replaces API)
        const result = {
          categories: [
            {
              name: 'appetizers',
              display_name: 'Appetizers',
              dish_count: 8,
              description: 'Start your meal with our delicious appetizers.',
            },
            {
              name: 'main_course',
              display_name: 'Main Course',
              dish_count: 15,
              description: 'Hearty and flavorful main dishes.',
            },
            {
              name: 'desserts',
              display_name: 'Desserts',
              dish_count: 6,
              description: 'Sweet treats to finish your meal.',
            },
            {
              name: 'beverages',
              display_name: 'Beverages',
              dish_count: 10,
              description: 'Refreshing drinks and specialty beverages.',
            },
          ],
          total_categories: 4,
          total_dishes: 39,
        };

        if (!isActive) return;

        const categories =
          Array.isArray(result?.categories) && result.categories.length > 0
            ? result.categories
            : Array.isArray(result)
            ? result
            : [];

        setSummary({
          categories,
          total_categories: result?.total_categories ?? categories.length,
          total_dishes:
            result?.total_dishes ??
            categories.reduce(
              (sum, category) => sum + (category.dish_count ?? 0),
              0
            ),
        });
      } catch (fetchError) {
        if (!isActive) return;
        console.error('Menu summary load failed:', fetchError);
        setError('Unable to load menu summary.');
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => {
      isActive = false;
    };
  }, []);

  const { categories, total_categories, total_dishes } = summary;
  const topCategories = categories.slice(0, 4);

  return (
    <section className="menu-summary-section">
      <div className="menu-summary-header">
        <div>
          <h3>Menu Summary</h3>
          <p>Lightweight overview across all menu categories.</p>
        </div>
        <div className="menu-summary-stats">
          <span>{total_categories} categories</span>
          <span>{total_dishes} dishes</span>
        </div>
      </div>

      {loading ? (
        <p className="menu-summary-status">Loading the menu summary…</p>
      ) : error ? (
        <p className="menu-summary-status error">{error}</p>
      ) : (
        <div className="menu-summary-list">
          {topCategories.map((category) => (
            <article key={category.name} className="menu-summary-item">
              <div className="menu-summary-title-row">
                <h4>{category.display_name || category.name}</h4>
                <span className="menu-summary-count">
                  {category.dish_count ?? 0} dishes
                </span>
              </div>
              {category.description && (
                <p className="menu-summary-description">
                  {category.description}
                </p>
              )}
            </article>
          ))}
          {topCategories.length === 0 && (
            <p className="menu-summary-status">No categories available.</p>
          )}
        </div>
      )}
    </section>
  );
};

export default MenuSummary;