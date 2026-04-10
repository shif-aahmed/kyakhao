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

function Home() {
  const [activeTab, setActiveTab] = useState('Search All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
  const [showTasteSurvey, setShowTasteSurvey] = useState(false)
  const [recipeSuggestion, setRecipeSuggestion] = useState(null)
  const [filteredRecipes, setFilteredRecipes] = useState(null)
  const [promotions, setPromotions] = useState([]) // Keep for front-end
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
    const tasteSurveyParam = searchParams.get('tasteSurvey')
    if (tasteSurveyParam === 'true' || tasteSurveyParam === '1') {
      setShowTasteSurvey(true)
      searchParams.delete('tasteSurvey')
      setSearchParams(searchParams, { replace: true })
    } else if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
      window.history.replaceState({}, document.title)
    }
  }, [location.state, searchParams, setSearchParams])

  // Switch to a requested tab via navigation state
  useEffect(() => {
    if (location.state && location.state.goToTab) {
      setActiveTab(location.state.goToTab)
      window.history.replaceState({}, document.title)
    }
  }, [location.state, setActiveTab])

  // **Removed API call for promotions** – keep empty array for front-end testing
  useEffect(() => {
    if (activeTab === 'Deals') {
      setPromotions([]) // just an empty array for front-end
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
    
    if (activeTab === 'Dishes') return <FoodGrid filters={null} />
    if (activeTab === 'Restaurants') return <RestaurantsSection />
    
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
          <div style={{ textAlign: 'center', padding: '4rem 2rem' }}>
            <p style={{ fontSize: '1.1rem', color: '#6b7280' }}>No active promotions at the moment.</p>
          </div>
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
    
    if (activeTab === 'Trending') return <NewInTown />
    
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
      <HeroBanner activeTab={activeTab} setActiveTab={setActiveTab} />
      <div className="container">{renderContent()}</div>
      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={() => setShowTasteSurvey(false)}
        onStartSurvey={() => setShowTasteSurvey(false)}
      />
    </div>
  )
}

export default Home