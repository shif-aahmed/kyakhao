import React from 'react';
import { useNavigate } from 'react-router-dom';
import './FilteredRecipeCards.css';

const FilteredRecipeCards = () => {
  const navigate = useNavigate();

  const recipes = [
    {
      id: 1,
      title: "Spicy Kimchi Fried Rice",
      match: 99,
      description: "A classic Korean comfort food with aged kimchi, crispy pork belly, and a fried egg on top. Perfectly balanced spicy and savory flavors.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800",
      tags: ["Korean", "Spicy", "Dinner", "Best Match"],
      isHighlighted: true
    },
    {
      id: 2,
      title: "Mediterranean Chickpea Salad",
      match: 97,
      description: "A refreshing and protein-packed salad with chickpeas, cucumbers, tomatoes, olives, and a zesty lemon-herb dressing. Ideal for a light lunch.",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
      tags: ["Vegetarian", "Healthy", "Lunch"],
      isHighlighted: false
    },
    {
      id: 3,
      title: "Creamy Tuscan Chicken",
      match: 77,
      description: "Tender chicken breasts simmered in a rich, creamy sauce with sun-dried tomatoes, spinach, and garlic. A delightful and hearty Italian-inspired dish.",
      image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&q=80&w=800",
      tags: ["Italian", "Creamy", "Dinner"],
      isHighlighted: false
    }
  ];

  return (
    <div className="filtered-recipe-cards">
      <div className="filtered-recipe-cards-container">
        {recipes.map((recipe) => (
          <div 
            key={recipe.id} 
            className={`filtered-recipe-card ${recipe.isHighlighted ? 'highlighted' : ''}`}
            onClick={() => navigate('/recipe', {
              state: {
                recipe: {
                  title: recipe.title,
                  image: recipe.image,
                  description: recipe.description,
                }
              }
            })}
          >
            <div className="filtered-recipe-card-image">
              <img src={recipe.image} alt={recipe.title} />
            </div>
            <div className="filtered-recipe-card-content">
              <div className="filtered-recipe-card-header">
                <h3 className="filtered-recipe-card-title">
                  {recipe.title}
                  <span className="filtered-recipe-card-match">{recipe.match}% Match</span>
                </h3>
              </div>
              <p className="filtered-recipe-card-description">{recipe.description}</p>
              <div className="filtered-recipe-card-tags">
                {recipe.tags.map((tag, index) => (
                  <span 
                    key={index} 
                    className={`filtered-recipe-card-tag ${tag === 'Best Match' ? 'best-match' : ''}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FilteredRecipeCards;

