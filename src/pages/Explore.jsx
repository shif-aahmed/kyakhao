import React, { useState, useEffect, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import ExploreHeroBanner from '../components/ExploreHeroBanner/ExploreHeroBanner'
import BannerNewFilter from '../components/BannerNewFilter/BannerNewFilter'
import FoodGrid from '../components/FoodGrid/FoodGrid'
import MenuSummary from '../components/MenuSummary/MenuSummary'
import MenuOverview from '../components/MenuOverview/MenuOverview'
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

  useEffect(() => {
    if (location.state && location.state.showTasteSurvey) {
      setShowTasteSurvey(true)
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
        // simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 500))

        const dummyCategoryDetails = {
          name: menuCategory,
          display_name: menuCategory.charAt(0).toUpperCase() + menuCategory.slice(1),
          description: `Explore delicious ${menuCategory} dishes!`,
          dish_count: 5,
          dishes: [
            { id: 1, name: `${menuCategory} Dish 1`, description: 'Tasty and fresh', price: 9.99, rating: 4.5 },
            { id: 2, name: `${menuCategory} Dish 2`, description: 'Delicious flavors', price: 12.5, rating: 4.0 },
            { id: 3, name: `${menuCategory} Dish 3`, description: 'Chef special', price: 15.0, rating: 5.0 },
            { id: 4, name: `${menuCategory} Dish 4`, description: 'Healthy choice', price: 8.75, rating: 4.2 },
            { id: 5, name: `${menuCategory} Dish 5`, description: 'Customer favorite', price: 11.0, rating: 4.8 },
          ],
        }

        if (isActive) {
          setCategoryDetails(dummyCategoryDetails)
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
                          : dish.price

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