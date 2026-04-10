import React, { useState, useEffect } from 'react';
import FoodCard from './FoodCard';
import Pagination from './Pagination';
import AddToCartModal from '../AddToCartModal/AddToCartModal';
import './FoodGrid.css';

const FoodGrid = ({ filters = null }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [foodItems, setFoodItems] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(false);
  const [dishesError, setDishesError] = useState(null);
  const itemsPerPage = 9;

  useEffect(() => {
    const localDishes = [
      { id: 1, image: null, title: 'Margherita Pizza', description: '', restaurant: 'Pizza House', rating: 4.5, reviews: 120, calories: 250, price: 12, tags: [] },
      { id: 2, image: null, title: 'Butter Chicken', description: '', restaurant: 'Spice Kitchen', rating: 4.7, reviews: 210, calories: 350, price: 15, tags: ['Spicy'] },
      { id: 3, image: null, title: 'Biryani', description: '', restaurant: 'Desi Grill', rating: 4.6, reviews: 180, calories: 400, price: 14, tags: ['Spicy'] },
      { id: 4, image: null, title: 'Pad Thai', description: '', restaurant: 'Thai Corner', rating: 4.4, reviews: 90, calories: 300, price: 13, tags: [] },
      { id: 5, image: null, title: 'Beef Burger', description: '', restaurant: 'Burger Hub', rating: 4.3, reviews: 75, calories: 500, price: 11, tags: [] },
      { id: 6, image: null, title: 'Sushi Platter', description: '', restaurant: 'Tokyo Sushi', rating: 4.8, reviews: 140, calories: 200, price: 18, tags: [] },
      { id: 7, image: null, title: 'Chicken Wings', description: '', restaurant: 'Wing Stop', rating: 4.2, reviews: 65, calories: 450, price: 10, tags: ['Spicy'] },
      { id: 8, image: null, title: 'Ramen Bowl', description: '', restaurant: 'Ramen Bar', rating: 4.6, reviews: 98, calories: 320, price: 13, tags: [] },
      { id: 9, image: null, title: 'Falafel Wrap', description: '', restaurant: 'Mediterranean Bites', rating: 4.4, reviews: 88, calories: 270, price: 9, tags: [] },
      { id: 10, image: null, title: 'BBQ Ribs', description: '', restaurant: 'Smoke House', rating: 4.7, reviews: 110, calories: 600, price: 20, tags: [] },
      { id: 11, image: null, title: 'Chicken Curry', description: '', restaurant: 'Curry Palace', rating: 4.5, reviews: 130, calories: 380, price: 14, tags: ['Spicy'] },
      { id: 12, image: null, title: 'Pasta Carbonara', description: '', restaurant: 'Italiano', rating: 4.6, reviews: 102, calories: 420, price: 16, tags: [] },
      { id: 13, image: null, title: 'Miso Soup', description: '', restaurant: 'Tokyo Sushi', rating: 4.2, reviews: 40, calories: 90, price: 6, tags: [] },
      { id: 14, image: null, title: 'Quinoa Salad', description: '', restaurant: 'Healthy Bowl', rating: 4.3, reviews: 55, calories: 180, price: 10, tags: [] },
      { id: 15, image: null, title: 'Vegetable Stir Fry', description: '', restaurant: 'Asian Delight', rating: 4.4, reviews: 72, calories: 210, price: 12, tags: [] }
    ];

    setFoodItems(localDishes);
  }, []);

  const filteredItems = React.useMemo(() => {
    if (!filters) return foodItems;

    return foodItems.filter(item => {
      if (filters.price && filters.price.length >= 2) {
        if (item.price < filters.price[0] || item.price > filters.price[1]) {
          return false;
        }
      }

      if (filters.spiceLevel > 0) {
        const hasSpicyTag = item.tags.includes('Spicy');
        if (filters.spiceLevel >= 3 && !hasSpicyTag) return false;
        if (filters.spiceLevel < 3 && hasSpicyTag) return false;
      }

      return true;
    });
  }, [filters, foodItems]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = filteredItems.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAddToCart = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  return (
    <div className="food-grid-container">

      {dishesLoading && (
        <div className="dishes-loading">Loading dishes...</div>
      )}

      {dishesError && (
        <div className="dishes-error">Error: {dishesError}</div>
      )}

      {!dishesLoading && !dishesError && filteredItems.length === 0 && (
        <div className="no-items-found">
          <h2>No items found</h2>
          <p>No items found matching your search criteria.</p>
        </div>
      )}

      {!dishesLoading && !dishesError && filteredItems.length > 0 && (
        <>
          <div className="food-grid">
            {currentItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      <AddToCartModal
        isOpen={isModalOpen}
        onClose={closeModal}
        dish={selectedItem}
      />

    </div>
  );
};

export default FoodGrid;