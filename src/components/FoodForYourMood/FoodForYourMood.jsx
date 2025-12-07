import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { listMoods, getMood, getDishesByMood } from "../../api";
import "../ExploreOurFood/ExploreOurFood.css";

const fallbackMoods = [
  {
    id: "fallback-comfort",
    title: "Comfort Biryani",
    description: "Match your craving with layered spice and aroma.",
    image:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fallback-spicy",
    title: "Spicy Street Snacks",
    description: "Fire up the senses with bold street-style bites.",
    image:
      "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fallback-fresh",
    title: "Fresh Wellness Bowls",
    description: "Bright, nourishing bowls for light cravings.",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fallback-cheesy",
    title: "Cheesy Pasta",
    description: "Creamy, cheesy pasta for a guilty pleasure.",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fallback-sweet",
    title: "Sweet Indulgence",
    description: "Dessert-forward bites that feel like celebration.",
    image:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&q=80&w=1400",
  },
  {
    id: "fallback-vibrant",
    title: "Vibrant Citrus Plates",
    description: "Crisp, zesty, and lively for any sunny day.",
    image:
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?auto=format&fit=crop&q=80&w=1400",
  },
];
const DEFAULT_MOOD_IMAGE =
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=1400";
const DEFAULT_DISH_IMAGE =
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=1400";

const extractArray = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (payload.items && Array.isArray(payload.items)) return payload.items;
  if (payload.moods && Array.isArray(payload.moods)) return payload.moods;
  if (payload.dishes && Array.isArray(payload.dishes)) return payload.dishes;
  if (payload.data && Array.isArray(payload.data)) return payload.data;
  return [];
};

const parseMoodCard = (item) => ({
  id: item.id || item.mood_id || item.uuid || null,
  title: item.name || item.title || item.label || "Mood Discovery",
  description:
    item.description ||
    item.tagline ||
    item.subtitle ||
    "Find dishes that match your vibe.",
  image:
    item.image_url ||
    item.image ||
    item.photo ||
    item.background ||
    DEFAULT_MOOD_IMAGE,
});

const parseDishCard = (item) => {
  const priceValue =
    item.price ??
    item.unit_price ??
    item.price_range ??
    item.cost ??
    item.minimum_price ??
    "";
  const priceLabel =
    typeof priceValue === "number" ? `$${priceValue.toFixed(2)}` : priceValue;

  return {
    id: item.id || item.dish_id || item.uuid || null,
    title:
      item.name ||
      item.title ||
      item.dish_name ||
      item.label ||
      "Delicious Choice",
    description: item.description || item.details || item.summary || "",
    restaurant:
      item.restaurant?.name ||
      item.restaurant_name ||
      item.restaurant ||
      "",
    image:
      item.image ||
      item.image_url ||
      item.photo ||
      item.thumbnail ||
      DEFAULT_DISH_IMAGE,
    price: priceLabel,
  };
};

const FoodForYourMood = () => {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [moodCards, setMoodCards] = useState([]);
  const [selectedMoodId, setSelectedMoodId] = useState(null);
  const [useApiMoods, setUseApiMoods] = useState(false);
  const [moodError, setMoodError] = useState("");
  const [moodLoading, setMoodLoading] = useState(true);
  const [recommendedDishes, setRecommendedDishes] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(false);
  const [dishesError, setDishesError] = useState("");
  const [moodDetails, setMoodDetails] = useState(null);
  const [moodDetailsLoading, setMoodDetailsLoading] = useState(false);
  const [moodDetailsError, setMoodDetailsError] = useState("");

  const currentMood =
    moodCards.find((mood) => mood.id === selectedMoodId) || moodCards[0];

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

  useEffect(() => {
    let isCancelled = false;

    const loadMoods = async () => {
      try {
        setMoodLoading(true);
        setMoodError("");
        
        const data = await listMoods();
        if (isCancelled) return;

        const raw = extractArray(data);
        const normalized = raw
          .map(parseMoodCard)
          .filter((mood) => Boolean(mood.id));

        if (normalized.length === 0) {
          setMoodCards([]);
          setUseApiMoods(false);
          setMoodError("");
          return;
        }

        setMoodCards(normalized);
        setSelectedMoodId(normalized[0].id);
        setUseApiMoods(true);
        setMoodError("");
      } catch (err) {
        if (isCancelled) return;
        console.warn("FoodForYourMood:", err);
        setMoodCards([]);
        setUseApiMoods(false);
        setMoodError("Failed to load moods.");
      } finally {
        if (!isCancelled) {
          setMoodLoading(false);
        }
      }
    };

    loadMoods();

    return () => {
      isCancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!useApiMoods || !selectedMoodId) {
      setRecommendedDishes([]);
      setDishesError("");
      setDishesLoading(false);
      setMoodDetails(null);
      setMoodDetailsError("");
      setMoodDetailsLoading(false);
      return;
    }

    let isCancelled = false;

    const loadMoodDetails = async () => {
      setMoodDetailsLoading(true);
      setMoodDetailsError("");
      try {
        const data = await getMood(selectedMoodId);
        if (isCancelled) return;

        // Handle different response formats
        let moodData = null;
        if (typeof data === 'string') {
          try {
            moodData = JSON.parse(data);
          } catch (e) {
            moodData = null;
          }
        } else if (data && data.data) {
          moodData = data.data;
        } else if (data && data.mood) {
          moodData = data.mood;
        } else {
          moodData = data;
        }

        setMoodDetails(moodData);
      } catch (err) {
        if (isCancelled) return;
        console.error("Error fetching mood details:", err);
        setMoodDetailsError("");
        setMoodDetails(null);
      } finally {
        if (!isCancelled) {
          setMoodDetailsLoading(false);
        }
      }
    };

    const loadDishes = async () => {
      setDishesLoading(true);
      setDishesError("");
      try {
        const data = await getDishesByMood(selectedMoodId, { limit: 6 });
        if (isCancelled) return;

        const rawDishes = extractArray(data);
        const normalizedDishes = rawDishes
          .map(parseDishCard)
          .filter((dish) => Boolean(dish.id));

        setRecommendedDishes(normalizedDishes.slice(0, 6));
      } catch (err) {
        if (isCancelled) return;
        console.error("Error fetching mood dishes:", err);
        setDishesError("Unable to load mood recommendations right now.");
        setRecommendedDishes([]);
      } finally {
        if (!isCancelled) {
          setDishesLoading(false);
        }
      }
    };

    loadMoodDetails();
    loadDishes();

    return () => {
      isCancelled = true;
    };
  }, [selectedMoodId, useApiMoods]);

  const handleMoodClick = (moodId) => {
    setSelectedMoodId(moodId);
  };

  return (
    <section className="explore-our-food-section">
      <div className="explore-food-container">
        <h2 className="explore-food-title">Food for Your Mood</h2>

        {moodLoading && (
          <div className="explore-food-loading">Loading moods...</div>
        )}
        {moodError && (
          <div className="explore-food-error">Error: {moodError}</div>
        )}
        {!moodLoading && !moodError && moodCards.length === 0 && (
          <div className="explore-food-empty">No items available</div>
        )}
        {!moodLoading && !moodError && moodCards.length > 0 && (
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
                    <p className="explore-food-description">
                      {mood.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {useApiMoods && (
          <div className="mood-recommendations">
            <div className="mood-recommendations-header">
              <h3>
                Recommended for {moodDetails?.name || moodDetails?.title || currentMood?.title || "your current mood"}
              </h3>
              <p>
                {moodDetails?.description || moodDetails?.tagline || moodDetails?.subtitle || "Handpicked dishes curated by KyaKhao AI."}
              </p>
            </div>

            {dishesLoading && (
              <p className="mood-loading-text">Loading mood picks…</p>
            )}
            {dishesError && <p className="mood-error-text">{dishesError}</p>}
            {!dishesLoading && !dishesError && recommendedDishes.length === 0 && (
              <p className="mood-empty-text">
                No dishes found for this mood yet.
              </p>
            )}

            {!dishesLoading && recommendedDishes.length > 0 && (
              <div className="mood-dish-grid">
                {recommendedDishes.map((dish) => (
                  <article 
                    key={dish.id} 
                    className="mood-dish-card"
                    onClick={() => navigate(`/dish/${dish.id}`)}
                    style={{ cursor: 'pointer' }}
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
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default FoodForYourMood;

