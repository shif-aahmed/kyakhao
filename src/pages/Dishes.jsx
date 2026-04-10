import React, { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import DishesHeroBanner from '../components/DishesHeroBanner/DishesHeroBanner'
import BannerNewFilter from '../components/BannerNewFilter/BannerNewFilter'
import FoodGrid from '../components/FoodGrid/FoodGrid'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import './Dishes.css'

function Dishes() {
  const [showTasteSurvey, setShowTasteSurvey] = useState(false)
  const [filters, setFilters] = useState(null)
  const location = useLocation()

  // Show taste survey modal if requested via navigation state
  useEffect(() => {
    if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
      // clear state so it doesn't persist on refresh
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  // Dummy dishes data for frontend-only mode
  const dummyDishes = [
    { id: 1, name: 'Spaghetti Bolognese', description: 'Classic Italian pasta', price: 12.99, rating: 4.5 },
    { id: 2, name: 'Margherita Pizza', description: 'Cheesy delight', price: 10.5, rating: 4.0 },
    { id: 3, name: 'Caesar Salad', description: 'Fresh and healthy', price: 8.75, rating: 4.2 },
    { id: 4, name: 'Grilled Chicken', description: 'Served with veggies', price: 14.0, rating: 4.7 },
    { id: 5, name: 'Chocolate Lava Cake', description: 'Rich and gooey', price: 6.5, rating: 5.0 },
  ]

  return (
    <div className="dishes-page">
      <DishesHeroBanner />
      <BannerNewFilter onFiltersChange={setFilters} />
      {/* Pass dummy dishes to FoodGrid */}
      <FoodGrid filters={filters} dummyDishes={dummyDishes} />
      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={() => setShowTasteSurvey(false)}
        onStartSurvey={() => setShowTasteSurvey(false)}
      />
    </div>
  )
}

export default Dishes