import React, { useState, useEffect } from 'react'
import HeroBanner from '../components/HeroBanner/HeroBanner'
import DishOfTheWeek from '../components/DishOfTheWeek/DishOfTheWeek'
import AISuggestions from '../components/AISuggestions/AISuggestions'
import TopRatedRestaurants from '../components/TopRatedRestaurants/TopRatedRestaurants'
import NewOnKyaKhao from '../components/NewOnKyaKhao/NewOnKyaKhao'
import RestaurantsSection from '../components/RestaurantsSection/RestaurantsSection'
import DishesGrid from '../components/DishesGrid/DishesGrid'
import DishesCategoryFilter from '../components/DishesCategoryFilter/DishesCategoryFilter'
import TrendingNow from '../components/TrendingNow/TrendingNow'
import FeaturedCreator from '../components/FeaturedCreator/FeaturedCreator'
import UploadModal from '../components/UploadModal/UploadModal'
import VideoPlayer from '../components/VideoPlayer/VideoPlayer'
import TrySomethingNew from '../components/TrySomethingNew/TrySomethingNew'
import CommunityCreations from '../components/CommunityCreations/CommunityCreations'
import CookingSection from '../components/CookingSection/CookingSection'
<<<<<<< HEAD
=======
import PopularFusionTags from '../components/PopularFusionTags/PopularFusionTags'
>>>>>>> temp-backup
import TopCreators from '../components/TopCreators/TopCreators'
import FilterSection from '../components/FilterSection/FilterSection'
import NewInTown from '../components/NewInTown/NewInTown'
import ExploreDishes from '../components/ExploreDishes/ExploreDishes'
import Deals from '../components/Deals/Deals'
import Benefits from '../components/Benefits/Benefits'
import LoyaltyTiers from '../components/LoyaltyTiers/LoyaltyTiers'
import UserProfile from '../components/UserProfile/UserProfile'

function Home() {
  const [activeTab, setActiveTab] = useState('Search All')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
  const [isVideoPlayerOpen, setIsVideoPlayerOpen] = useState(false)
  const [currentVideo, setCurrentVideo] = useState(null)
<<<<<<< HEAD
  const [uploadedVlogs, setUploadedVlogs] = useState([])
  const [appliedFilters, setAppliedFilters] = useState(null)
=======
>>>>>>> temp-backup

  const handleVideoClick = (videoData) => {
    setCurrentVideo(videoData)
    setIsVideoPlayerOpen(true)
  }

  const handleCloseVideo = () => {
    setIsVideoPlayerOpen(false)
    setCurrentVideo(null)
  }

<<<<<<< HEAD
  const handleVideoUploaded = (newVlog) => {
    setUploadedVlogs(prev => [newVlog, ...prev])
  }

  const handleFiltersChange = (filters) => {
    setAppliedFilters(filters);
  }

=======
>>>>>>> temp-backup
  // Scroll to top whenever activeTab changes
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderContent = () => {
    if (activeTab === 'Restaurants') {
      return <RestaurantsSection />
    }
    
<<<<<<< HEAD
    if (activeTab === 'Taste Fusion') {
=======
    if (activeTab === 'Things to Do') {
>>>>>>> temp-backup
      return (
        <div>
          <TrySomethingNew onVideoClick={handleVideoClick} />
          <CommunityCreations />
<<<<<<< HEAD
=======
          <PopularFusionTags />
>>>>>>> temp-backup
          <TopCreators />
        </div>
      )
    }
    
<<<<<<< HEAD
    if (activeTab === 'Trending') {
      return (
        <div>
          <NewInTown />
          <ExploreDishes />
=======
    if (activeTab === 'AI Picks') {
      return (
        <div>
          <FilterSection />
          <Deals />
          <Benefits />
          <LoyaltyTiers />
          <UserProfile />
>>>>>>> temp-backup
        </div>
      )
    }
    
<<<<<<< HEAD
    if (activeTab === 'Vlogs') {
=======
    if (activeTab === 'Dishes') {
>>>>>>> temp-backup
      return (
        <div>
          <DishesCategoryFilter 
            onCategoryChange={setSelectedCategory}
            onUploadClick={() => setIsUploadModalOpen(true)}
          />
          <DishesGrid 
            selectedCategory={selectedCategory}
            onVideoClick={handleVideoClick}
<<<<<<< HEAD
            uploadedVlogs={uploadedVlogs}
=======
>>>>>>> temp-backup
          />
          <TrendingNow onVideoClick={handleVideoClick} />
          <FeaturedCreator />
          <UploadModal 
            isOpen={isUploadModalOpen}
            onClose={() => setIsUploadModalOpen(false)}
<<<<<<< HEAD
            onVideoUploaded={handleVideoUploaded}
=======
>>>>>>> temp-backup
          />
          <VideoPlayer 
            isOpen={isVideoPlayerOpen}
            onClose={handleCloseVideo}
            videoData={currentVideo}
          />
        </div>
      )
    }
    
<<<<<<< HEAD
    if (activeTab === 'Discounts') {
      return (
        <div>
          <Deals />
          <Benefits />
          <LoyaltyTiers />
          <UserProfile />
=======
    if (activeTab === 'Deals') {
      return (
        <div>
          <FilterSection />
          <NewInTown />
          <ExploreDishes />
>>>>>>> temp-backup
        </div>
      )
    }
    
    return (
      <div>
        <DishOfTheWeek />
        <AISuggestions />
        <TopRatedRestaurants setActiveTab={setActiveTab} />
        <NewOnKyaKhao />
<<<<<<< HEAD

=======
        <CommunityCreations />
        <PopularFusionTags />
        <TopCreators />
>>>>>>> temp-backup
      </div>
    )
  }

  return (
<<<<<<< HEAD
    <div style={{ overflowX: 'hidden' }}>
=======
    <div>
>>>>>>> temp-backup
      <HeroBanner 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
      />
      {renderContent()}
    </div>
  )
}

export default Home
