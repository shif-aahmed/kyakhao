import React, { useState, useEffect } from 'react';
import FoodCard from './FoodCard';
import Pagination from './Pagination';
import AddToCartModal from '../AddToCartModal/AddToCartModal';
import { listDishes, listDishesByMenuCategory, getDishesByCuisine, getDishesByMood } from '../../api';
import './FoodGrid.css';

const FoodGrid = ({ filters = null }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [foodItems, setFoodItems] = useState([]);
  const [dishesLoading, setDishesLoading] = useState(true);
  const [dishesError, setDishesError] = useState(null);
  const itemsPerPage = 9; // Changed to 9 to ensure complete rows of 3 cards

  // Fetch dishes from API
  useEffect(() => {
    const fetchDishes = async () => {
      try {
        setDishesLoading(true);
        setDishesError(null);
        
        // Build query parameters
        const queryParams = {
          limit: itemsPerPage,
          offset: (currentPage - 1) * itemsPerPage,
        };
        
        // Determine API endpoint based on filters
        const menuCategoryFilter = filters?.menuCategory;
        const isMenuCategory = !!(menuCategoryFilter && menuCategoryFilter !== 'All');
        let data;
        
        if (isMenuCategory) {
          // Add filter parameters for menu category endpoint
          if (filters.sort) {
            queryParams.sort = filters.sort;
          }
          if (filters.restaurant_id) {
            queryParams.restaurant_id = filters.restaurant_id;
          }
          if (filters.price && filters.price.length >= 2) {
            queryParams.max_price = filters.price[1];
          } else if (filters.max_price) {
            queryParams.max_price = filters.max_price;
          }
          if (filters.minRating) {
            queryParams.min_rating = filters.minRating;
          }
          if (filters.is_featured !== undefined && filters.is_featured !== null) {
            queryParams.is_featured = filters.is_featured;
          }
          
          data = await listDishesByMenuCategory(menuCategoryFilter, queryParams);
        } else if (filters && filters.cuisine_id) {
          // Add sort parameter if available
          if (filters.sort) {
            queryParams.sort = filters.sort;
          }
          
          data = await getDishesByCuisine(filters.cuisine_id, queryParams);
        } else if (filters && filters.mood_id) {
          // Add sort parameter if available
          if (filters.sort) {
            queryParams.sort = filters.sort;
          }
          
          data = await getDishesByMood(filters.mood_id, queryParams);
        } else {
          // Add filter parameters for general dishes endpoint
          if (filters) {
            if (filters.restaurant_id) {
              queryParams.restaurant_id = filters.restaurant_id;
            }
            if (filters.price && filters.price.length >= 2) {
              queryParams.max_price = filters.price[1];
            }
            if (filters.minRating) {
              queryParams.min_rating = filters.minRating;
            }
            if (filters.is_featured !== undefined && filters.is_featured !== null) {
              queryParams.is_featured = filters.is_featured;
            }
            if (filters.sort) {
              queryParams.sort = filters.sort;
            }
          }
          
          data = await listDishes(queryParams);
        }
        
        // Handle different response formats
        let dishesData = [];
        
        if (typeof data === 'string') {
          try {
            dishesData = JSON.parse(data);
          } catch (e) {
            dishesData = [];
          }
        } else if (Array.isArray(data)) {
          dishesData = data;
        } else if (data && Array.isArray(data.items)) {
          dishesData = data.items;
        } else if (data && Array.isArray(data.dishes)) {
          dishesData = data.dishes;
        } else if (data && data.data && Array.isArray(data.data)) {
          dishesData = data.data;
        } else {
          dishesData = [];
        }
        
        // Map API response to component format
        const mappedDishes = dishesData.map((dish) => ({
          id: dish.id || dish.dish_id,
          image: dish.image || dish.image_url || dish.photo || null,
          title: dish.name || dish.title || dish.dish_name || 'Unknown Dish',
          description: dish.description || dish.details || '',
          restaurant: dish.restaurant?.name || dish.restaurant_name || dish.restaurant || 'Unknown Restaurant',
          rating: dish.rating || dish.average_rating || dish.avg_rating || 0,
          reviews: dish.reviews_count || dish.review_count || dish.reviews || 0,
          calories: dish.calories || 0,
          price: dish.price || dish.unit_price || 0,
          tags: dish.tags || dish.categories || []
        }));
        
        setFoodItems(mappedDishes);
      } catch (err) {
        console.error('Error fetching dishes:', err);
        setDishesError(err.message || 'Failed to load dishes');
        setFoodItems([]);
      } finally {
        setDishesLoading(false);
      }
    };

    fetchDishes();
  }, [currentPage, filters, itemsPerPage]);

  // Filter food items based on applied filters
  const filteredItems = React.useMemo(() => {
    if (!filters) return foodItems;

    return foodItems.filter(item => {
      // Price filter
      if (filters.price && filters.price.length >= 2) {
        if (item.price < filters.price[0] || item.price > filters.price[1]) {
          return false;
        }
      }

      // Spice level filter
      if (filters.spiceLevel > 0) {
        const hasSpicyTag = item.tags.includes('Spicy');
        if (filters.spiceLevel >= 3 && !hasSpicyTag) {
          return false;
        }
        if (filters.spiceLevel < 3 && hasSpicyTag) {
          return false;
        }
      }

      // Cuisine filter
      if (filters.cuisine !== 'All Cuisines') {
        const cuisineMap = {
          'Italian': ['Margherita Pizza', 'Pasta Carbonara'],
          'Pakistani': ['Butter Chicken', 'Biryani', 'Chicken Tikka'],
          'Thai': ['Pad Thai'],
          'Chinese': ['Vegetable Stir Fry'],
          'Indian': ['Butter Chicken', 'Biryani', 'Chicken Curry', 'Chicken Tikka'],
          'Mexican': ['Tacos Al Pastor'],
          'Japanese': ['Sushi Platter', 'Ramen Bowl', 'Miso Soup'],
          'American': ['Beef Burger', 'Chicken Wings', 'BBQ Ribs', 'Beef Steak']
        };
        if (cuisineMap[filters.cuisine] && !cuisineMap[filters.cuisine].includes(item.title)) {
          return false;
        }
      }

      // Meal type filter
      if (filters.mealType !== 'All Meal Types') {
        const mealTypeMap = {
          'Breakfast': ['Caesar Salad', 'Quinoa Salad'],
          'Lunch': ['Margherita Pizza', 'Tacos Al Pastor', 'Sushi Platter', 'Vegan Buddha Bowl', 'Biryani', 'Pad Thai', 'Beef Burger', 'Caesar Salad', 'Chicken Wings', 'Fish & Chips', 'Ramen Bowl', 'Greek Gyro', 'BBQ Ribs', 'Falafel Wrap', 'Chicken Curry', 'Pasta Carbonara', 'Miso Soup', 'Chicken Tikka', 'Quinoa Salad', 'Beef Steak', 'Vegetable Stir Fry'],
          'Dinner': ['Butter Chicken', 'Margherita Pizza', 'Tacos Al Pastor', 'Sushi Platter', 'Vegan Buddha Bowl', 'Biryani', 'Pad Thai', 'Beef Burger', 'Chicken Wings', 'Fish & Chips', 'Ramen Bowl', 'Greek Gyro', 'BBQ Ribs', 'Falafel Wrap', 'Chicken Curry', 'Pasta Carbonara', 'Miso Soup', 'Chicken Tikka', 'Quinoa Salad', 'Beef Steak', 'Vegetable Stir Fry'],
          'Snacks': ['Chicken Wings', 'Falafel Wrap'],
          'Desserts': ['Chocolate Lava Cake', 'Chocolate Mousse']
        };
        if (mealTypeMap[filters.mealType] && !mealTypeMap[filters.mealType].includes(item.title)) {
          return false;
        }
      }

      // Dietary filter
      if (filters.dietary !== 'All Dietary') {
        const dietaryMap = {
          'Vegetarian': ['Margherita Pizza', 'Vegan Buddha Bowl', 'Caesar Salad', 'Falafel Wrap', 'Miso Soup', 'Quinoa Salad', 'Vegetable Stir Fry'],
          'Vegan': ['Vegan Buddha Bowl', 'Falafel Wrap', 'Quinoa Salad', 'Vegetable Stir Fry'],
          'Gluten-Free': ['Sushi Platter', 'Vegan Buddha Bowl', 'Caesar Salad', 'Miso Soup', 'Quinoa Salad'],
          'Keto': ['BBQ Ribs', 'Beef Steak'],
          'Halal': ['Butter Chicken', 'Biryani', 'Chicken Curry', 'Chicken Tikka'],
          'Kosher': ['Caesar Salad', 'Falafel Wrap']
        };
        if (dietaryMap[filters.dietary] && !dietaryMap[filters.dietary].includes(item.title)) {
          return false;
        }
      }

      // Portion size filter
      if (filters.portionSize !== 'All Portions') {
        const portionMap = {
          'Small': ['Chocolate Lava Cake', 'Miso Soup', 'Chocolate Mousse'],
          'Medium': ['Margherita Pizza', 'Tacos Al Pastor', 'Vegan Buddha Bowl', 'Pad Thai', 'Caesar Salad', 'Chicken Wings', 'Ramen Bowl', 'Greek Gyro', 'Falafel Wrap', 'Pasta Carbonara', 'Chicken Tikka', 'Quinoa Salad', 'Vegetable Stir Fry'],
          'Large': ['Butter Chicken', 'Sushi Platter', 'Biryani', 'Beef Burger', 'Fish & Chips', 'BBQ Ribs', 'Chicken Curry', 'Beef Steak'],
          'Family Size': ['Sushi Platter', 'BBQ Ribs', 'Beef Steak']
        };
        if (portionMap[filters.portionSize] && !portionMap[filters.portionSize].includes(item.title)) {
          return false;
        }
      }

      // Flavor profile filter
      if (filters.flavorProfile !== 'All Flavors') {
        const flavorMap = {
          'Sweet': ['Chocolate Lava Cake', 'Chocolate Mousse'],
          'Savory': ['Butter Chicken', 'Margherita Pizza', 'Tacos Al Pastor', 'Sushi Platter', 'Biryani', 'Pad Thai', 'Beef Burger', 'Caesar Salad', 'Chicken Wings', 'Fish & Chips', 'Ramen Bowl', 'Greek Gyro', 'BBQ Ribs', 'Falafel Wrap', 'Chicken Curry', 'Pasta Carbonara', 'Miso Soup', 'Chicken Tikka', 'Quinoa Salad', 'Beef Steak', 'Vegetable Stir Fry'],
          'Spicy': ['Butter Chicken', 'Tacos Al Pastor', 'Biryani', 'Chicken Wings', 'Ramen Bowl', 'BBQ Ribs', 'Chicken Curry', 'Chicken Tikka'],
          'Umami': ['Sushi Platter', 'Ramen Bowl', 'Miso Soup'],
          'Sour': ['Caesar Salad'],
          'Bitter': ['Quinoa Salad'],
          'Tangy': ['BBQ Ribs'],
          'Mild': ['Margherita Pizza', 'Sushi Platter', 'Vegan Buddha Bowl', 'Caesar Salad', 'Fish & Chips', 'Falafel Wrap', 'Miso Soup', 'Quinoa Salad', 'Vegetable Stir Fry']
        };
        if (flavorMap[filters.flavorProfile] && !flavorMap[filters.flavorProfile].includes(item.title)) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  // Calculate pagination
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

  // Reset to page 1 when filters change
  React.useEffect(() => {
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
      
      {/* Add to Cart Modal */}
      <AddToCartModal 
        isOpen={isModalOpen}
        onClose={closeModal}
        dish={selectedItem}
      />
    </div>
  );
};

export default FoodGrid;
