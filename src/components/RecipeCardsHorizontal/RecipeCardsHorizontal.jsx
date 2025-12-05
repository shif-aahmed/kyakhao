import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight } from '@fortawesome/free-solid-svg-icons';
import './RecipeCardsHorizontal.css';

const RecipeCardsHorizontal = ({ filteredRecipes }) => {
  const navigate = useNavigate();
  const scrollContainerRef = useRef(null);
  
  // Static fallback recipes (used when no filtered data available)
  const staticRecipes = [
    {
      id: 1,
      title: "Comfort Biryani",
      subtitle: "Comfort Food",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=300&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Spicy Street Snacks",
      subtitle: "High Protein",
      image: "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?w=300&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Fresh Wellness Bowls",
      subtitle: "A classic choice for a cozy evening!",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop"
    },
    {
      id: 4,
      title: "Cheesy Pasta",
      subtitle: "Perfect for health",
      image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=300&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Sweet Indulgence",
      subtitle: "Dessert-forward bites",
      image: "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=300&h=300&fit=crop"
    }
  ];

  // Decide which recipes to show
  const recipesToShow = filteredRecipes && filteredRecipes.length > 0 ? filteredRecipes : staticRecipes;

  // Normalize recipes
  const normalizedRecipes = recipesToShow.map(recipe => ({
    id: recipe.id,
    title: recipe.title || recipe.name || 'Unknown Dish',
    subtitle: recipe.subtitle || recipe.description || recipe.category || 'Delicious choice',
    image: recipe.image || recipe.image_url || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop'
  }));

  const handleScrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 280, behavior: 'smooth' });
    }
  };

  return (
    <div className="recipe-cards-horizontal">
      <div className="recipe-cards-horizontal-wrapper">
        <h2 className="recipe-cards-horizontal-section-title">Feed For You</h2>
        <div className="recipe-cards-horizontal-container" ref={scrollContainerRef}>
          {normalizedRecipes.map((recipe, index) => (
            <div 
              key={recipe.id || index} 
              className="recipe-card-horizontal"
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
              <div className="recipe-card-horizontal-image">
                <img 
                  src={recipe.image} 
                  alt={recipe.title}
                  className="recipe-card-horizontal-img"
                />
              </div>
              <div className="recipe-card-horizontal-content">
                <h3 className="recipe-card-horizontal-title">{recipe.title}</h3>
                <p className="recipe-card-horizontal-subtitle">{recipe.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
        <button className="recipe-cards-horizontal-nav-btn" onClick={handleScrollRight}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </div>
  );
};

export default RecipeCardsHorizontal;










