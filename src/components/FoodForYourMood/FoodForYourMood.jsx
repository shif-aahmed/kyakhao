import React, { useRef } from "react";
import "../ExploreOurFood/ExploreOurFood.css";

const FoodForYourMood = () => {
  const dishes = [
    {
      id: 1,
      title: "Comfort Biryani",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    },
    {
      id: 2,
      title: "Spicy Street Snacks",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2045",
    },
    {
      id: 3,
      title: "Fresh Wellness Bowls",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
    },
    {
      id: 4,
      title: "Cheesy Pasta",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2045",
    },
    {
      id: 5,
      title: "Sweet Indulgence",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=300&h=200&fit=crop",
    },
    {
      id: 6,
      title: "Comfort Biryani",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1974",
    },
    {
      id: 7,
      title: "Spicy Street Snacks",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2045",
    },
    {
      id: 8,
      title: "Fresh Wellness Bowls",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=200&fit=crop",
    },
    {
      id: 9,
      title: "Cheesy Pasta",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1552580715-4d9bc27f1e2f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2045",
    },
    {
      id: 10,
      title: "Sweet Indulgence",
      description: "Match your craving",
      image:
        "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=300&h=200&fit=crop",
    },
  ];

  const sliderRef = useRef(null);

  React.useEffect(() => {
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

  return (
    <section className="explore-our-food-section">
      <div className="explore-food-container">
        <h2 className="explore-food-title">Food for Your Mood</h2>

        <div className="explore-food-slider" ref={sliderRef}>
          {dishes.map((dish) => (
            <div key={dish.id} className="explore-food-card">
              <div className="explore-food-image-container">
                <img
                  src={dish.image}
                  alt={dish.title}
                  className="explore-food-image"
                />
              </div>
              <div className="explore-food-content">
                <h3 className="explore-food-card-title">{dish.title}</h3>
                <p className="explore-food-description">
                  {dish.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FoodForYourMood;

