import React, { useState, useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import HeroBanner from '../components/HeroBanner/HeroBanner'
import ActionSection from '../components/ActionSection/ActionSection'
import './Home.css'
import ExploreOurFood from '../components/ExploreOurFood/ExploreOurFood'
import FeaturedDishes from '../components/FeaturedDishes/FeaturedDishes'
import DishOfTheWeek from '../components/DishOfTheWeek/DishOfTheWeek'
import TopRatedDishes from '../components/TopRatedDishes/TopRatedDishes'
import FoodForYourMood from '../components/FoodForYourMood/FoodForYourMood'
import TopRatedRestaurants from '../components/TopRatedRestaurants/TopRatedRestaurants'
import RestaurantsSection from '../components/RestaurantsSection/RestaurantsSection'
import DishesGrid from '../components/DishesGrid/DishesGrid'
import DishesCategoryFilter from '../components/DishesCategoryFilter/DishesCategoryFilter'
import ReviewsVlogs from '../components/ReviewsVlogs/ReviewsVlogs'
import TrendingNow from '../components/TrendingNow/TrendingNow'
import FeaturedCreator from '../components/FeaturedCreator/FeaturedCreator'
import UploadModal from '../components/UploadModal/UploadModal'
import VideoPlayer from '../components/VideoPlayer/VideoPlayer'
import TrySomethingNew from '../components/TrySomethingNew/TrySomethingNew'
import CommunityCreations from '../components/CommunityCreations/CommunityCreations'
import NewInTown from '../components/NewInTown/NewInTown'
import NewKyaKhao from '../components/NewKyaKhao/NewKyaKhao'
import PopularFusionTags from '../components/PopularFusionTags/PopularFusionTags'
import MeetCreators from '../components/MeetCreators/MeetCreators'
import RecipeCards from '../components/RecipeCards/RecipeCards'
import RecipeCardsHorizontal from '../components/RecipeCardsHorizontal/RecipeCardsHorizontal'
import AIPickFilter from '../components/AIPickFilter/AIPickFilter'
import FoodGrid from '../components/FoodGrid/FoodGrid'
import { getActivePromotions } from '../api'

function Home() {
  const [activeTab, setActiveTab] = useState('Search All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
  const [showTasteSurvey, setShowTasteSurvey] = useState(false)
  const [recipeSuggestion, setRecipeSuggestion] = useState(null)
  const [filteredRecipes, setFilteredRecipes] = useState(null)
  const [promotions, setPromotions] = useState([])
  const [promotionsLoading, setPromotionsLoading] = useState(false)
  const [promotionsError, setPromotionsError] = useState(null)
  const location = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()

  const handleVideoClick = (videoData) => {
    setCurrentVideo(videoData)
    setIsVideoPlayerOpen(true)
  }

  const handleCloseVideo = () => {
    setIsVideoPlayerOpen(false)
    setCurrentVideo(null)
  }

  // Scroll to top whenever activeTab changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Show taste survey modal if requested via navigation state or URL query parameter
  useEffect(() => {
    // Check URL query parameter
    const tasteSurveyParam = searchParams.get('tasteSurvey')
    if (tasteSurveyParam === 'true' || tasteSurveyParam === '1') {
      setShowTasteSurvey(true)
      // Remove query parameter from URL without page reload
      searchParams.delete('tasteSurvey')
      setSearchParams(searchParams, { replace: true })
    }
    // Check navigation state
    else if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
      // clear state so it doesn't persist on refresh
      window.history.replaceState({}, document.title)
    }
  }, [location.state, searchParams, setSearchParams])

  // Switch to a requested tab (e.g., Restaurants) via navigation state
  useEffect(() => {
    if (location.state && location.state.goToTab) {
      setActiveTab(location.state.goToTab)
      window.history.replaceState({}, document.title)
    }
  }, [location.state, setActiveTab])

  // Fetch active promotions when Deals tab is active
  useEffect(() => {
    if (activeTab === 'Deals') {
      const fetchPromotions = async () => {
        try {
          setPromotionsLoading(true)
          setPromotionsError(null)
          
          const data = await getActivePromotions()
          
          // Handle different response formats
          let promotionsData = []
          
          if (typeof data === 'string') {
            try {
              promotionsData = JSON.parse(data)
            } catch (e) {
              promotionsData = []
            }
          } else if (Array.isArray(data)) {
            promotionsData = data
          } else if (data && Array.isArray(data.items)) {
            promotionsData = data.items
          } else if (data && Array.isArray(data.promotions)) {
            promotionsData = data.promotions
          } else if (data && data.data && Array.isArray(data.data)) {
            promotionsData = data.data
          } else {
            promotionsData = []
          }
          
          setPromotions(promotionsData)
        } catch (err) {
          console.error('Error fetching promotions:', err)
          setPromotionsError(err.message || 'Failed to load promotions')
          setPromotions([])
        } finally {
          setPromotionsLoading(false)
        }
      }

      fetchPromotions()
    }
  }, [activeTab])

  const renderContent = () => {
    if (activeTab === 'AIPIX') {
      return (
        <div>
          <RecipeCards filteredRecipes={filteredRecipes} />
          <RecipeCardsHorizontal filteredRecipes={filteredRecipes} />
          <AIPickFilter 
            setRecipeSuggestion={setRecipeSuggestion} 
            setFilteredRecipes={setFilteredRecipes} 
          />
        </div>
      )
    }
    
    if (activeTab === 'Dishes') {
      return (
        <div>
          <FoodGrid filters={null} />
        </div>
      )
    }
    
    if (activeTab === 'Restaurants') {
      return <RestaurantsSection />
    }
    
    if (activeTab === 'Taste Fusion') {
      return (
        <div>
          <TrySomethingNew onVideoClick={handleVideoClick} />
          <CommunityCreations />
          <PopularFusionTags />
          <MeetCreators />
        </div>
      )
    }
    
    if (activeTab === 'Deals') {
      return (
        <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '2rem', textAlign: 'center' }}>Active Promotions</h2>
          {promotionsLoading && (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Loading promotions...</p>
            </div>
          )}
          {promotionsError && (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#dc2626' }}>
              <p>Error: {promotionsError}</p>
            </div>
          )}
          {!promotionsLoading && !promotionsError && promotions.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
              <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>No active promotions at the moment.</p>
            </div>
          )}
          {!promotionsLoading && !promotionsError && promotions.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {promotions.map((promotion, index) => (
                <div 
                  key={promotion.id || promotion.promotion_id || index}
                  style={{
                    background: 'white',
                    borderRadius: '12px',
                    padding: '1.5rem',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #e5e7eb'
                  }}
                >
                  {promotion.title && (
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#1f2937', marginBottom: '0.75rem' }}>
                      {promotion.title}
                    </h3>
                  )}
                  {promotion.description && (
                    <p style={{ fontSize: '0.95rem', color: '#6b7280', marginBottom: '0.75rem', lineHeight: '1.5' }}>
                      {promotion.description}
                    </p>
                  )}
                  {promotion.discount_percentage && (
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#dc2626', marginBottom: '0.5rem' }}>
                      {promotion.discount_percentage}% OFF
                    </div>
                  )}
                  {promotion.discount_amount && (
                    <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#dc2626', marginBottom: '0.5rem' }}>
                      {promotion.currency || 'PKR'} {promotion.discount_amount} OFF
                    </div>
                  )}
                  {promotion.promo_code && (
                    <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#f3f4f6', borderRadius: '8px' }}>
                      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>Promo Code: </span>
                      <span style={{ fontSize: '1rem', fontWeight: 600, color: '#1f2937', fontFamily: 'monospace' }}>
                        {promotion.promo_code}
                      </span>
                    </div>
                  )}
                  {promotion.valid_until && (
                    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', color: '#9ca3af' }}>
                      Valid until: {new Date(promotion.valid_until).toLocaleDateString()}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )
    }
    
    if (activeTab === 'Vlogs') {
      return (
        <div>
          <DishesCategoryFilter 
            activeCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onUploadClick={() => setIsUploadModalOpen(true)}
          />
          <DishesGrid 
            selectedCategory={selectedCategory}
            onVideoClick={handleVideoClick}
          />
          <ReviewsVlogs />
          <TrendingNow onVideoClick={handleVideoClick} />
          <FeaturedCreator />
          <UploadModal 
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
          />
          <VideoPlayer 
            isOpen={isVideoPlayerOpen}
            onClose={handleCloseVideo}
            videoData={currentVideo}
          />
        </div>
      )
    }
    
    if (activeTab === 'Trending') {
      return (
        <div>
          <NewInTown />
        </div>
      )
    }
    
    return (
      <div>
        <ActionSection />
        <FeaturedDishes />
        <DishOfTheWeek />
        <TopRatedDishes />
        <ExploreOurFood />
        <FoodForYourMood />
        <TopRatedRestaurants />
        <NewKyaKhao />
      </div>
    )
  }

  return (
    <div className="home-page">
      <HeroBanner 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      />
      
      <div className="container">
        {renderContent()}
      </div>
      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={() => setShowTasteSurvey(false)}
        onStartSurvey={() => setShowTasteSurvey(false)}
      />
    </div>
  )
}

export default Home
