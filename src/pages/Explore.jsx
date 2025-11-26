import React, { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import ExploreHeroBanner from '../components/ExploreHeroBanner/ExploreHeroBanner'
import BannerNewFilter from '../components/BannerNewFilter/BannerNewFilter'
import FoodGrid from '../components/FoodGrid/FoodGrid'
import DishesCategoryFilter from '../components/DishesCategoryFilter/DishesCategoryFilter'
import MenuSummary from '../components/MenuSummary/MenuSummary'
import MenuOverview from '../components/MenuOverview/MenuOverview'
import { getMenuCategoryDetails } from '../api'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import './Explore.css'

function Explore() {
  const [showTasteSurvey, setShowTasteSurvey] = useState(false)
  const [filters, setFilters] = useState(null)
  const [menuCategory, setMenuCategory] = useState('All')
  const [categoryDetails, setCategoryDetails] = useState(null)
  const [categoryPreviewLoading, setCategoryPreviewLoading] = useState(false)
  const [categoryPreviewError, setCategoryPreviewError] = useState('')
  const location = useLocation()
  const filterSort = filters?.sort || null

  // Show taste survey modal if requested via navigation state
  useEffect(() => {
    if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
      // clear state so it doesn't persist on refresh
      window.history.replaceState({}, document.title)
    }
  }, [location.state])

  useEffect(() => {
    if (!menuCategory || menuCategory === 'All') {
      setCategoryDetails(null)
      setCategoryPreviewError('')
      setCategoryPreviewLoading(false)
      return
    }

    let isActive = true

    const fetchCategoryDetails = async () => {
      setCategoryPreviewLoading(true)
      setCategoryPreviewError('')

      try {
        const params = { limit: 5 }

        if (filterSort) {
          params.sort = filterSort
        }

        const result = await getMenuCategoryDetails(menuCategory, params)

        if (isActive) {
          setCategoryDetails(result)
        }
      } catch (err) {
        if (isActive) {
          console.error('Unable to load category details:', err)
          setCategoryDetails(null)
          setCategoryPreviewError('Unable to load category details right now.')
        }
      } finally {
        if (isActive) {
          setCategoryPreviewLoading(false)
        }
      }
    }

    fetchCategoryDetails()

    return () => {
      isActive = false
    }
  }, [menuCategory, filterSort])

  const combinedFilters = useMemo(() => {
    const baseFilters = filters ? { ...filters } : {}

    if (menuCategory && menuCategory !== 'All') {
      baseFilters.menuCategory = menuCategory
    } else {
      delete baseFilters.menuCategory
    }

    return Object.keys(baseFilters).length ? baseFilters : null
  }, [filters, menuCategory])

  const previewDishes = categoryDetails?.dishes?.slice(0, 4) || []

  return (
    <div className="explore-page">
      <ExploreHeroBanner />
      <div className="explore-category-section">
        <DishesCategoryFilter
          activeCategory={menuCategory}
          onCategoryChange={(category) => setMenuCategory(category)}
          onUploadClick={() => {}}
        />
        <MenuSummary />

        {menuCategory && menuCategory !== 'All' && (
          <div className="explore-category-preview">
            {categoryPreviewLoading ? (
              <p className="category-preview-status">Loading category details…</p>
            ) : categoryPreviewError ? (
              <p className="category-preview-status error">{categoryPreviewError}</p>
            ) : categoryDetails ? (
              <>
                <div className="category-preview-heading">
                  <div>
                    <h3>{categoryDetails.display_name || categoryDetails.name}</h3>
                    {categoryDetails.description && (
                      <p className="category-preview-description">
                        {categoryDetails.description}
                      </p>
                    )}
                  </div>
                  <span className="category-preview-count">
                    {categoryDetails.dish_count ?? categoryDetails.dishes?.length ?? 0} dishes
                  </span>
                </div>

                <div className="category-preview-dishes">
                  {previewDishes.length > 0 ? (
                    previewDishes.map((dish) => {
                      const price =
                        typeof dish.price === 'number'
                          ? `$${dish.price.toFixed(2)}`
                          : dish.price;

                      return (
                        <article key={dish.id || dish.name} className="category-preview-dish">
                          <p className="preview-dish-name">{dish.name}</p>
                          {dish.description && (
                            <p className="preview-dish-description">{dish.description}</p>
                          )}
                          <div className="preview-dish-meta">
                            {price && <span className="preview-dish-price">{price}</span>}
                            {dish.rating && (
                              <span className="preview-dish-rating">⭐ {dish.rating}</span>
                            )}
                          </div>
                        </article>
                      )
                    })
                  ) : (
                    <p className="category-preview-status">No dishes available in this category yet.</p>
                  )}
                </div>
              </>
            ) : (
              <p className="category-preview-status">No category details available.</p>
            )}
          </div>
        )}
      </div>
      <BannerNewFilter onFiltersChange={setFilters} />
      <FoodGrid filters={combinedFilters} />
      <MenuOverview />
      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={() => setShowTasteSurvey(false)}
        onStartSurvey={() => setShowTasteSurvey(false)}
      />
    </div>
  )
}

export default Explore
