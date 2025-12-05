import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faStar } from '@fortawesome/free-solid-svg-icons';
import './RecipeCards.css';

const RecipeCards = ({ filteredRecipes }) => {
  const navigate = useNavigate();
  
  // Static fallback recipes (used when no filtered data available)
  const staticRecipes = [
    {
      id: 1,
      title: "Chicken Teriyaki Bowl",
      restaurant: "Novu",
      rating: 4.7,
      reviews: 210,
      tags: ["High Protein", "Low Fat", "Asian"],
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Buttermilk Chicken",
      restaurant: "Jessie's",
      rating: 4.6,
      reviews: 189,
      tags: ["Comfort Food", "Chicken", "Burger"],
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Dynamite Prawns",
      restaurant: "Fuchsia Kitchen",
      rating: 4.8,
      reviews: 245,
      tags: ["Spicy", "Seafood", "Appetizer"],
      image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=300&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Creamy Tomato Pasta",
      restaurant: "Bella Italia",
      rating: 4.5,
      reviews: 156,
      tags: ["Italian", "Vegetarian", "Comfort Food"],
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=300&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Spicy Tofu Stir-fry",
      restaurant: "Zen Garden",
      rating: 4.4,
      reviews: 132,
      tags: ["Vegan", "Asian", "Healthy"],
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=300&h=300&fit=crop"
    }
  ];

  // Decide which recipes to show
  const recipesToShow = filteredRecipes && filteredRecipes.length > 0 ? filteredRecipes : staticRecipes;

  // Ensure recipes have required fields
  const normalizedRecipes = recipesToShow.map(recipe => ({
    id: recipe.id,
    title: recipe.title || recipe.name || 'Unknown Dish',
    restaurant: recipe.restaurant || recipe.restaurant_name || 'Unknown',
    rating: recipe.rating || recipe.average_rating || 4.5,
    reviews: recipe.reviews || recipe.review_count || 0,
    tags: recipe.tags || recipe.tag || [],
    image: recipe.image || recipe.image_url || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop'
  }));

  return (
    <div className="recipe-cards">
      <div className="recipe-cards-wrapper">
        <h2 className="recipe-cards-section-title">Suggestions For You</h2>
        <div className="recipe-cards-container">
          {normalizedRecipes.map((recipe, index) => (
            <div 
              key={recipe.id || index} 
              className="recipe-card"
              onClick={() =>
                navigate('/recipe', {
                  state: {
                    recipe: {
                      title: recipe.title,
                      image: recipe.image,
                    },
                    related: normalizedRecipes.filter(r => (r.id || r.title) !== (recipe.id || recipe.title)),
                  },
                })
              }
            >
              <div className="recipe-card-image">
                <img 
                  src={recipe.image} 
                  alt={recipe.title}
                  className="recipe-card-img"
                />
              </div>
              <div className="recipe-card-content">
                <h3 className="recipe-card-title">{recipe.title}</h3>
                <p className="recipe-card-restaurant">{recipe.restaurant}</p>
                <div className="recipe-card-rating">
                  <FontAwesomeIcon icon={faStar} className="recipe-card-star" />
                  <span className="recipe-card-rating-value">{recipe.rating}</span>
                  <span className="recipe-card-reviews">({recipe.reviews} reviews)</span>
                </div>
                {recipe.tags && recipe.tags.length > 0 && (
                  <div className="recipe-card-tags">
                    {recipe.tags.slice(0, 3).map((tag, tagIndex) => (
                      <span key={tagIndex} className="recipe-card-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RecipeCards;
