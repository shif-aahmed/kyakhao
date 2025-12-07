import React, { useState, useEffect } from 'react'
import { listRestaurants } from '../../api'
import './RestaurantGrid.css'
import ReservationSidebar from '../ReservationSidebar/ReservationSidebar'

const RestaurantGrid = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [selectedRestaurant, setSelectedRestaurant] = useState(null)
  const [restaurants, setRestaurants] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch restaurants from API
  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        setLoading(true)
        setError(null)
        
        const data = await listRestaurants({ limit: 20, offset: 0 })
        
        // Handle different response formats
        let restaurantsData = []
        
        if (Array.isArray(data)) {
          restaurantsData = data
        } else if (data && Array.isArray(data.items)) {
          restaurantsData = data.items
        } else if (data && Array.isArray(data.restaurants)) {
          restaurantsData = data.restaurants
        } else if (data && data.data && Array.isArray(data.data)) {
          restaurantsData = data.data
        }
        
        // Map API response to component format
        const mappedRestaurants = restaurantsData.map((restaurant) => ({
          id: restaurant.id,
          name: restaurant.name || 'Unknown Restaurant',
          cuisine: restaurant.cuisine?.name || restaurant.cuisine_name || restaurant.cuisine || 'Unknown',
          location: restaurant.city || restaurant.address || restaurant.location || 'Unknown',
          rating: restaurant.rating || restaurant.average_rating || 0,
          reviews: restaurant.review_count || restaurant.reviews || 0,
          image: restaurant.image || restaurant.image_url || 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=300&h=200&fit=crop',
          times: ['7:30 PM', '8:00 PM', '8:30 PM'] // Default times, can be enhanced with API data
        }))
        
        setRestaurants(mappedRestaurants)
      } catch (err) {
        console.error('Error fetching restaurants:', err)
        setError(err.message || 'Failed to load restaurants')
        setRestaurants([])
      } finally {
        setLoading(false)
      }
    }

    fetchRestaurants()
  }, [])

  const staticRestaurants = [
    {
      id: 1,
      name: 'Sakura Sushi Bar',
      cuisine: 'Japanese',
      location: 'Clifton',
      rating: 4.8,
      reviews: 317,
      image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      times: ['7:30 PM', '8:30 PM', '9:30 PM']
    },
    {
      id: 2,
      name: 'The Grand Bistro',
      cuisine: 'Italian',
      location: 'DHA Phase 6',
      rating: 4.7,
      reviews: 383,
      image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      times: ['7:30 PM', '8:00 PM', '8:30 PM']
    },
    {
      id: 3,
      name: 'Olive Tree Cafe',
      cuisine: 'Mediterranean',
      location: 'DHA Phase 6',
      rating: 4.6,
      reviews: 110,
      image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      times: ['7:30 PM', '8:00 PM', '8:30 PM']
    },
    {
      id: 4,
      name: 'Lahori Delights',
      cuisine: 'Pakistani',
      location: 'Gulshan-e-Iqbal',
      rating: 4.5,
      reviews: 250,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      times: ['7:30 PM', '8:00 PM', '8:30 PM']
    },
    {
      id: 5,
      name: 'Spicy Wok House',
      cuisine: 'Chinese',
      location: 'Clifton',
      rating: 4.3,
      reviews: 271,
      image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      times: ['7:00 PM', '8:00 PM', '9:00 PM']
    },
    {
      id: 6,
      name: 'Curry Haven',
      cuisine: 'Indian',
      location: 'Bahria Town',
      rating: 4.1,
      reviews: 272,
      image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      times: ['6:30 PM', '7:30 PM', '8:30 PM']
    }
  ]

  if (loading) {
    return (
      <div className="restaurant-grid-section">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <p>Loading restaurants...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="restaurant-grid-section">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '2rem', color: 'red' }}>
            <p>Error: {error}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="restaurant-grid-section">
      <div className="container">
        <div className="restaurant-grid">
          {restaurants.length > 0 ? restaurants.map(restaurant => (
            <div className="restaurant-card" key={restaurant.id}>
              <div className="card-image">
                <img src={restaurant.image} alt={restaurant.name} />
                <div className="premium-badge">Premium Table Available</div>
              </div>
              <div className="card-content">
                <h3 className="restaurant-name">{restaurant.name}</h3>
                <p className="restaurant-info">{restaurant.cuisine} • {restaurant.location}</p>
                <div className="rating">
                  <span className="star">⭐</span>
                  <span className="rating-value">{restaurant.rating}</span>
                  <span className="reviews">({restaurant.reviews} reviews)</span>
                </div>
                <div className="time-slots">
                  {restaurant.times.map((time, index) => (
                    <span key={index} className="time-slot">{time}</span>
                  ))}
                </div>
                <div className="card-actions">
                  <button 
                    className="reserve-btn"
                    onClick={() => {
                      setSelectedRestaurant(restaurant)
                      setSidebarOpen(true)
                    }}
                  >
                    Reserve Now
                  </button>
                  <button className="details-btn">View Details</button>
                </div>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '2rem', gridColumn: '1 / -1' }}>
              <p>No restaurants available at the moment.</p>
            </div>
          )}
        </div>
      </div>
      
      <ReservationSidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        restaurant={selectedRestaurant}
      />
    </div>
  )
}

export default RestaurantGrid
