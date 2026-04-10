import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar, faClock, faUtensils } from '@fortawesome/free-solid-svg-icons';
import './RecipeDetails.css';

const RecipeDetails = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Mock recipe data if location.state.recipe is not available
  const recipe = location.state?.recipe || {
    title: 'Spicy Penne Pasta',
    summary: 'Enjoy this chef-curated dish with rich flavors and simple steps to cook at home.',
    image: 'https://via.placeholder.com/800x450.png?text=Recipe+Image',
    rating: 4.7,
    reviews: 245,
    chef: 'Chef Isabella',
    cuisine: 'Italian',
    tags: ['Italian', 'Spicy', 'Dinner', 'Vegetarian', 'Quick'],
    prepTime: '25 mins',
    ingredients: [
      'Penne Pasta (400g)',
      'Garlic (4 cloves, minced)',
      'Fresh Basil (1/2 cup, chopped)',
      'Olive Oil (3 tbsp)',
      'San Marzano Tomatoes (800g can, crushed)',
      'Red Chili Flakes (1/2 tsp)',
      'Parmesan Cheese (1/4 cup, grated)',
      'Salt & Black Pepper to taste'
    ],
    method: [
      'Cook the penne pasta according to package directions until al dente. Reserve 1 cup of pasta water, then drain the pasta.',
      'While pasta cooks, heat olive oil in a large skillet over medium heat. Add minced garlic and red chili flakes. Sauté for 1 minute.',
      'Pour in the crushed tomatoes, season with salt and pepper. Simmer for 15–20 minutes, stirring occasionally.',
      'Add the drained pasta to the sauce. Toss well. Adjust consistency with reserved pasta water if needed.',
      'Stir in fresh chopped basil. Serve immediately, garnished with Parmesan cheese and basil leaves.'
    ]
  };

  // Mock related recipes if none provided
  const related = (location.state?.related || [
    { id: 1, title: 'Creamy Alfredo Pasta', image: 'https://via.placeholder.com/300x200.png?text=Alfredo' },
    { id: 2, title: 'Pesto Penne', image: 'https://via.placeholder.com/300x200.png?text=Pesto' },
    { id: 3, title: 'Arrabiata Pasta', image: 'https://via.placeholder.com/300x200.png?text=Arrabiata' },
    { id: 4, title: 'Vegetable Lasagna', image: 'https://via.placeholder.com/300x200.png?text=Lasagna' },
  ]).filter(r => r.image && r.title).slice(0, 4);

  const renderStars = (value) => {
    const full = Math.floor(value);
    const arr = [];
    for (let i = 0; i < full; i++) arr.push(<FontAwesomeIcon key={`s${i}`} icon={faStar} className="recipe-details-star filled" />);
    while (arr.length < 5) arr.push(<FontAwesomeIcon key={`e${arr.length}`} icon={faStar} className="recipe-details-star empty" />);
    return arr;
  };

  return (
    <div className="recipe-details-page">
      <div className="recipe-details-hero">
        <button
          className="recipe-details-back-btn"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <img src={recipe.image} alt={recipe.title} className="recipe-details-hero-img" />
        <div className="recipe-details-hero-info">
          <h1 className="recipe-details-title">{recipe.title}</h1>
          <div className="recipe-details-meta">
            <span className="recipe-details-rating">
              {renderStars(recipe.rating)}
              <span className="recipe-details-rating-value">{recipe.rating.toFixed(1)}</span>
              <span className="recipe-details-reviews">({recipe.reviews} Reviews)</span>
            </span>
            <span className="recipe-details-dot" />
            <span className="recipe-details-cuisine">{recipe.cuisine}</span>
          </div>
          <div className="recipe-details-tags">
            {recipe.tags.map((t, i) => (
              <span key={i} className="recipe-details-tag">{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="recipe-details-container">
        <div className="recipe-details-header">
          <div className="recipe-details-author-meta">
            <span>By {recipe.chef}</span>
            <span className="recipe-details-meta-item"><FontAwesomeIcon icon={faClock} />{recipe.prepTime}</span>
            <span className="recipe-details-meta-item"><FontAwesomeIcon icon={faUtensils} />Serves 2</span>
          </div>
        </div>

        <p className="recipe-details-summary">{recipe.summary}</p>

        <div className="recipe-details-sections">
          <div className="recipe-details-card">
            <div className="recipe-details-card-header">Ingredients</div>
            <ul className="recipe-details-ingredients">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="recipe-details-ingredient-item">
                  <span className="recipe-details-ingredient-bullet" />
                  <span className="recipe-details-ingredient-text">{ing}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="recipe-details-card">
            <div className="recipe-details-card-header">Method</div>
            <ol className="recipe-details-method">
              {recipe.method.map((step, idx) => (
                <li key={idx} className="recipe-details-method-step">{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {related.length > 0 && (
          <div className="recipe-details-related-section">
            <h2 className="recipe-details-related-title">Related Dishes</h2>
            <div className="recipe-details-related-grid">
              {related.map((item, idx) => (
                <div key={item.id || idx} className="recipe-details-related-card">
                  <div className="recipe-details-related-card-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="recipe-details-related-card-body">
                    <div className="recipe-details-related-card-title">{item.title}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeDetails;