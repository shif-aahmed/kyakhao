import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../ExploreOurFood/ExploreOurFood.css";

const fallbackMoods = [
  {
    id: "comfort",
    title: "Comfort Biryani",
    description: "Match your craving with layered spice and aroma.",
    image:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "spicy",
    title: "Spicy Street Snacks",
    description: "Fire up the senses with bold street-style bites.",
    image:
      "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fresh",
    title: "Fresh Wellness Bowls",
    description: "Bright, nourishing bowls for light cravings.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "cheesy",
    title: "Cheesy Pasta",
    description: "Creamy, cheesy pasta for a guilty pleasure.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "sweet",
    title: "Sweet Indulgence",
    description: "Dessert-forward bites that feel like celebration.",
    image:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "vibrant",
    title: "Vibrant Citrus Plates",
    description: "Crisp, zesty, and lively for any sunny day.",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&q=80&w=1400",
  },
];

const localDishes = [
  {
    id: 1,
    title: "Chicken Biryani",
    description: "Aromatic basmati rice layered with spiced chicken.",
    restaurant: "Karachi Kitchen",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=1400",
    price: "$12.00",
  },
  {
    id: 2,
    title: "Pad Thai",
    description: "Classic Thai noodles tossed in tangy tamarind sauce.",
    restaurant: "Bangkok Bites",
    image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&q=80&w=1400",
    price: "$11.00",
  },
  {
    id: 3,
    title: "Sushi Platter",
    description: "Fresh assorted sushi rolls and nigiri.",
    restaurant: "Tokyo Sushi",
    image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=1400",
    price: "$18.00",
  },
  {
    id: 4,
    title: "Beef Burger",
    description: "Juicy grilled beef burger with cheddar.",
    restaurant: "Burger Hub",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1400",
    price: "$10.00",
  },
  {
    id: 5,
    title: "Falafel Wrap",
    description: "Crispy falafel wrapped with tahini sauce.",
    restaurant: "Mediterranean Bites",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=1400",
    price: "$9.00",
  },
  {
    id: 6,
    title: "Chocolate Lava Cake",
    description: "Warm chocolate cake with molten center.",
    restaurant: "Sweet Cravings",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=1400",
    price: "$7.00",
  },
];

const FoodForYourMood = () => {
  const navigate = useNavigate();
  const sliderRef = useRef(null);

  const [moodCards, setMoodCards] = useState([]);
  const [selectedMoodId, setSelectedMoodId] = useState(null);
  const [recommendedDishes, setRecommendedDishes] = useState([]);

  const currentMood =
    moodCards.find((mood) => mood.id === selectedMoodId) || moodCards[0];

  useEffect(() => {
    setMoodCards(fallbackMoods);
    setSelectedMoodId(fallbackMoods[0].id);
  }, []);

  useEffect(() => {
    setRecommendedDishes(localDishes.slice(0, 6));
  }, [selectedMoodId]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderRef.current) {
        sliderRef.current.scrollBy({ left: 320, behavior: "smooth" });
        if (
          sliderRef.current.scrollLeft + sliderRef.current.offsetWidth >=
          sliderRef.current.scrollWidth
        ) {
          sliderRef.current.scrollTo({ left: 0, behavior: "smooth" });
        }
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  const handleMoodClick = (moodId) => {
    setSelectedMoodId(moodId);
  };

  return (
    <section className="explore-our-food-section">
      <div className="explore-food-container">
        <h2 className="explore-food-title">Food for Your Mood</h2>

        <div className="explore-food-slider" ref={sliderRef}>
          {moodCards.map((mood) => {
            const isActive = mood.id === selectedMoodId;

            const cardStyle = isActive
              ? {
                  borderColor: "#f97316",
                  boxShadow: "0 12px 35px rgba(249, 115, 22, 0.25)",
                }
              : undefined;

            return (
              <article
                key={mood.id}
                className="explore-food-card"
                style={cardStyle}
                onClick={() => handleMoodClick(mood.id)}
              >
                <div className="explore-food-image-container">
                  <img
                    src={mood.image}
                    alt={mood.title}
                    className="explore-food-image"
                  />
                </div>

                <div className="explore-food-content">
                  <h3 className="explore-food-card-title">{mood.title}</h3>
                  <p className="explore-food-description">{mood.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mood-recommendations">
          <div className="mood-recommendations-header">
            <h3>Recommended for {currentMood?.title}</h3>
            <p>Handpicked dishes curated for your mood.</p>
          </div>

          <div className="mood-dish-grid">
            {recommendedDishes.map((dish) => (
              <article
                key={dish.id}
                className="mood-dish-card"
                onClick={() => navigate(`/dish/${dish.id}`)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="mood-dish-image"
                />

                <div className="mood-dish-info">
                  <h4>{dish.title}</h4>
                  {dish.description && <p>{dish.description}</p>}

                  <div className="mood-dish-meta">
                    {dish.restaurant && (
                      <span className="mood-dish-restaurant">
                        {dish.restaurant}
                      </span>
                    )}

                    {dish.price && (
                      <span className="mood-dish-price">{dish.price}</span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FoodForYourMood;