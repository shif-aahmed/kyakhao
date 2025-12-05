# API Requirements Report for KyaKhao Website

## Required APIs

### 1. Trending Videos API
**Component:** `src/components/TrendingNow/TrendingNow.jsx`  
**Page:** Home Page - "Vlogs" tab  
**Data Required:**
- Video ID, title, author/channel name
- Views count, time posted, duration, thumbnail
- Category/tags, video URL

### 2. Review Vlogs API
**Component:** `src/components/ReviewsVlogs/ReviewsVlogs.jsx`  
**Page:** Home Page - "Vlogs" tab  
**Data Required:**
- Vlog ID, title, author, avatar, category
- Views, time posted, thumbnail, duration
- Video URL, description

### 3. Featured Creator API
**Component:** `src/components/FeaturedCreator/FeaturedCreator.jsx`  
**Page:** Home Page - "Vlogs" tab  
**Data Required:**
- Creator ID, name, quote/testimonial
- Profile link, channel link
- Featured content

### 4. Pricing Plans API
**Component:** `src/pages/Pricing.jsx`  
**Page:** Pricing Page  
**Data Required:**
- Plan ID, name, price, billing period
- Features list (with included/excluded status)
- Plan description, badge text
- Active status, availability

### 5. Filter Options API
**Component:** `src/components/FoodGrid/FoodGrid.jsx`  
**Page:** Explore Page  
**Data Required:**
- Available cuisines list
- Meal types list
- Dietary restrictions list
- Portion sizes list
- Flavor profiles list
- Dish-to-filter mappings (or filter dishes server-side)
