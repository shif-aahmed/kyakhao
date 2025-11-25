import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faLightbulb, 
  faPen, 
  faFilter, 
  faChevronDown, 
  faSearch,
  faThumbsUp,
  faEllipsis
} from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-regular-svg-icons';
import UniversalDropdown from '../UniversalDropdown/UniversalDropdown';
import './Reviews.css';

const Reviews = () => {
  const [sortBy, setSortBy] = useState('Most recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [reviews, setReviews] = useState([]);
  const [overallRating, setOverallRating] = useState(4.8);
  const [totalReviews, setTotalReviews] = useState(3341);

  // Update overall rating when reviews change
  useEffect(() => {
    if (reviews.length > 0) {
      const newReviewsSum = reviews.reduce((sum, review) => sum + review.rating, 0);
      const originalSum = 4.8 * 3341; // Original average * original count
      const newTotal = 3341 + reviews.length;
      const newAverage = (originalSum + newReviewsSum) / newTotal;
      
      setOverallRating(Math.round(newAverage * 10) / 10); // Round to 1 decimal place
      setTotalReviews(newTotal);
    }
  }, [reviews]);

  // Event handlers
  const handleTipsQA = () => {
    // Create tips modal
    const modal = document.createElement('div');
    modal.className = 'reviews-modal-overlay';
    modal.innerHTML = `
      <div class="reviews-modal-content-large">
        <h3 class="reviews-modal-title">Tips & Q&A (38)</h3>
        <div class="reviews-modal-section">
          <div class="reviews-modal-qa-item">
            <div class="reviews-modal-qa-question">Q: Is this restaurant family-friendly?</div>
            <div class="reviews-modal-qa-answer">A: Yes, they have highchairs and a kids menu.</div>
            <small class="reviews-modal-qa-date">Asked 2 days ago</small>
          </div>
          <div class="reviews-modal-qa-item">
            <div class="reviews-modal-qa-question">Q: Do they take reservations?</div>
            <div class="reviews-modal-qa-answer">A: Yes, reservations are recommended, especially on weekends.</div>
            <small class="reviews-modal-qa-date">Asked 1 week ago</small>
          </div>
        </div>
        <button onclick="this.parentElement.parentElement.remove()" class="reviews-modal-button-close">Close</button>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };

  const handleAllReviews = () => {
    // Scroll to reviews section or show all reviews
    const reviewsSection = document.querySelector('.reviews-review-card');
    if (reviewsSection) {
      reviewsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShareTip = () => {
    // Create tip sharing form
    const modal = document.createElement('div');
    modal.className = 'reviews-modal-overlay';
    modal.innerHTML = `
      <div class="reviews-modal-content">
        <h3 class="reviews-modal-title">Share a Tip</h3>
        <textarea 
          placeholder="Share your tip about this restaurant..." 
          class="reviews-modal-textarea"
        ></textarea>
        <div class="reviews-modal-buttons">
          <button 
            onclick="this.parentElement.parentElement.parentElement.remove()" 
            class="reviews-modal-button-cancel"
          >Cancel</button>
          <button 
            onclick="this.parentElement.parentElement.parentElement.remove()" 
            class="reviews-modal-button-submit"
          >Share Tip</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  };

  const handleWriteReview = () => {
    // Get restaurant data from URL or use default
    const urlParams = new URLSearchParams(window.location.search);
    const restaurantId = urlParams.get('id') || window.location.pathname.split('/').pop();
    
    // Try to get restaurant from page context or use default
    let restaurant = {
      name: "Sette Di Vino",
      address: "Piazza di Spagna 1",
      location: "Pienza, Italy",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=400&fit=crop"
    };
    
    // Try to get restaurant data from the page
    const restaurantNameEl = document.querySelector('.restaurant-detail-name');
    const restaurantImageEl = document.querySelector('.restaurant-detail-hero-image img');
    const restaurantAddressEl = document.querySelector('.restaurant-detail-address-info');
    
    if (restaurantNameEl) {
      restaurant.name = restaurantNameEl.textContent.trim();
    }
    if (restaurantImageEl) {
      restaurant.image = restaurantImageEl.src;
    }
    if (restaurantAddressEl) {
      const addressText = restaurantAddressEl.textContent.trim();
      // Try to parse address - format might be "Address, City, Country"
      const lines = addressText.split('\n').filter(line => line.trim());
      if (lines.length > 0) {
        const fullAddress = lines[0].trim();
        const parts = fullAddress.split(',');
        restaurant.address = parts[0] || "Piazza di Spagna 1";
        if (parts.length > 1) {
          restaurant.location = parts.slice(1).join(',').trim() || "Pienza, Italy";
        }
      }
    }

    // Create review form with two-column layout
    const modal = document.createElement('div');
    modal.className = 'reviews-modal-overlay';
    modal.innerHTML = `
      <div class="reviews-modal-content-two-column">
        <!-- Left Column: Restaurant Info -->
        <div class="reviews-modal-left-column">
          <h2 class="reviews-modal-visit-heading">Tell us, how was your visit?</h2>
          <div class="reviews-modal-restaurant-image">
            <img src="${restaurant.image}" alt="${restaurant.name}" />
          </div>
          <div class="reviews-modal-restaurant-info">
            <div class="reviews-modal-restaurant-name">${restaurant.name}</div>
            <div class="reviews-modal-restaurant-address">${restaurant.address}</div>
            <div class="reviews-modal-restaurant-location">${restaurant.location}</div>
          </div>
        </div>

        <!-- Right Column: Review Form -->
        <div class="reviews-modal-right-column">
          <!-- Rating Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">How would you rate your experience?</label>
            <div class="reviews-modal-rating-circles" id="rating-stars-new">
              ${[...Array(5)].map((_, i) => `<span class="reviews-modal-rating-circle" data-rating="${i + 1}" onclick="updateRating(${i + 1})"></span>`).join('')}
              <span class="reviews-modal-rating-text" id="rating-text">Average</span>
            </div>
          </div>

          <!-- When did you go Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">When did you go?</label>
            <div class="reviews-modal-dropdown-new">
              <select class="reviews-modal-select-new" id="visit-date">
                <option value="October 2025" selected>October 2025</option>
                <option value="September 2025">September 2025</option>
                <option value="August 2025">August 2025</option>
                <option value="July 2025">July 2025</option>
              </select>
            </div>
          </div>

          <!-- Spice level Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">Spice level was?</label>
            <div class="reviews-modal-dropdown-new">
              <select class="reviews-modal-select-new" id="spice-level">
                <option value="Medium Spicy" selected>Medium Spicy</option>
                <option value="Mild">Mild</option>
                <option value="Spicy">Spicy</option>
                <option value="Very Spicy">Very Spicy</option>
                <option value="Not Spicy">Not Spicy</option>
              </select>
            </div>
          </div>

          <!-- Delivery time Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">Delivery time was?</label>
            <div class="reviews-modal-dropdown-new">
              <select class="reviews-modal-select-new" id="delivery-time">
                <option value="On Time Now" selected>On Time Now</option>
                <option value="Early">Early</option>
                <option value="Late">Late</option>
                <option value="Very Late">Very Late</option>
              </select>
            </div>
          </div>

          <!-- Who did you go with Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">Who did you go with?</label>
            <div class="reviews-modal-tags-new">
              <button class="reviews-modal-tag-new active" data-type="business">Business</button>
              <button class="reviews-modal-tag-new" data-type="couples">Couples</button>
              <button class="reviews-modal-tag-new" data-type="family">Family</button>
              <button class="reviews-modal-tag-new" data-type="friends">Friends</button>
              <button class="reviews-modal-tag-new" data-type="solo">Solo</button>
            </div>
          </div>

          <!-- Write your review Section -->
          <div class="reviews-modal-section-new">
            <div class="reviews-modal-header-new">
              <label class="reviews-modal-label-new">Write your review</label>
              <span class="reviews-modal-tips-link">💡 Review tips</span>
            </div>
            <textarea 
              placeholder="bbbbbb" 
              class="reviews-modal-textarea-new"
              id="review-text-new"
            ></textarea>
            <div class="reviews-modal-char-count" id="review-char-count">6 characters</div>
          </div>

          <!-- Title your review Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">Title your review</label>
            <input 
              type="text" 
              placeholder="Give us the gist of your experience" 
              class="reviews-modal-input-new"
              id="review-title-new"
            />
            <div class="reviews-modal-char-count" id="title-char-count">0 characters</div>
          </div>

          <!-- Add photos Section -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-label-new">Add some photos</label>
            <div class="reviews-modal-subtitle">Optional</div>
            <div class="reviews-modal-photo-upload" id="photo-upload-area">
              <div class="reviews-modal-camera-icon">📷</div>
              <div class="reviews-modal-upload-text">Click to add photos or drag and drop</div>
            </div>
            <input 
              type="file" 
              id="review-images-new"
              accept="image/*"
              multiple
              style="display: none;"
            />
            <div id="image-preview-new" class="reviews-modal-image-preview-new"></div>
          </div>

          <!-- Certification Checkbox -->
          <div class="reviews-modal-section-new">
            <label class="reviews-modal-checkbox-label">
              <input type="checkbox" class="reviews-modal-checkbox-new" id="certification-checkbox" />
              <span class="reviews-modal-checkbox-text">
                I certify that this review is based on my own experience and is my genuine opinion of this restaurant, and that I have no personal or business relationship with this establishment, and have not been offered any incentive or payment originating from the establishment to write this review. I understand that Tripadvisor has a zero-tolerance policy on fake reviews. <span class="reviews-modal-fraud-link">consequences of review fraud</span>
              </span>
            </label>
          </div>

          <!-- Continue Button -->
          <div class="reviews-modal-buttons-new">
            <button 
              onclick="window.submitReviewNew()" 
              class="reviews-modal-continue-btn"
            >Continue</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Wait for DOM to be ready, then setup events and initialize
    setTimeout(() => {
      // Ensure textarea has the default value (set programmatically to be safe)
      const textarea = modal.querySelector('#review-text-new');
      if (textarea) {
        // Set value if not already set
        if (!textarea.value || textarea.value.trim() === '') {
          textarea.value = 'bbbbbb';
        }
      }
      
      // Add event listeners for new functionality
      setupNewModalEvents(modal);
      
      // Setup image upload functionality
      setupImageUpload(modal);
      
      // Initialize rating to 3 (Average) - fill first 3 circles
      updateRating(3);
      
      // Force update character counts after everything is set
      if (textarea) {
        const textareaCount = modal.querySelector('#review-char-count');
        if (textareaCount) {
          const length = textarea.value ? textarea.value.length : 0;
          textareaCount.textContent = `${length} characters`;
        }
      }
      
      const titleInput = modal.querySelector('#review-title-new');
      const titleCount = modal.querySelector('#title-char-count');
      if (titleInput && titleCount) {
        const length = titleInput.value ? titleInput.value.length : 0;
        titleCount.textContent = `${length} characters`;
      }
    }, 100);
  };

  // Setup image upload functionality
  const setupImageUpload = (modal) => {
    const imageInput = modal.querySelector('#review-images-new');
    const imagePreview = modal.querySelector('#image-preview-new');
    const photoUploadArea = modal.querySelector('#photo-upload-area');
    
    if (!imageInput || !photoUploadArea) return;
    
    // Click handler for upload area
    photoUploadArea.addEventListener('click', () => {
      imageInput.click();
    });
    
    // Drag and drop handlers
    photoUploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      photoUploadArea.style.borderColor = '#DC2626';
      photoUploadArea.style.background = '#F9FAFB';
    });
    
    photoUploadArea.addEventListener('dragleave', (e) => {
      e.preventDefault();
      photoUploadArea.style.borderColor = '#D1D5DB';
      photoUploadArea.style.background = '#FAFAFA';
    });
    
    photoUploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      photoUploadArea.style.borderColor = '#D1D5DB';
      photoUploadArea.style.background = '#FAFAFA';
      
      const files = Array.from(e.dataTransfer.files);
      const imageFiles = files.filter(file => file.type.startsWith('image/'));
      
      if (imageFiles.length > 0) {
        // Create a new FileList-like object
        const dataTransfer = new DataTransfer();
        imageFiles.forEach(file => dataTransfer.items.add(file));
        imageInput.files = dataTransfer.files;
        
        // Trigger change event
        imageInput.dispatchEvent(new Event('change', { bubbles: true }));
      }
    });
    
    // File input change handler
    if (imageInput && imagePreview) {
      imageInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        imagePreview.innerHTML = '';
        
        files.forEach((file, index) => {
          if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const imageDiv = document.createElement('div');
              imageDiv.className = 'reviews-modal-preview-image-new';
              imageDiv.innerHTML = `
                <img src="${event.target.result}" alt="Preview ${index + 1}" />
                <button class="reviews-modal-remove-image-new" onclick="this.parentElement.remove(); updateFileInputAfterRemove()">×</button>
              `;
              imagePreview.appendChild(imageDiv);
            };
            reader.readAsDataURL(file);
          }
        });
      });
    }
    
    // Function to update file input after removing an image
    window.updateFileInputAfterRemove = () => {
      const previewImages = modal.querySelectorAll('.reviews-modal-preview-image-new');
      if (previewImages.length === 0 && imageInput) {
        imageInput.value = '';
      }
    };
  };

  // Setup event listeners for the new modal
  const setupNewModalEvents = (modal) => {
    // Rating circles
    const circles = modal.querySelectorAll('.reviews-modal-rating-circle');
    circles.forEach((circle, index) => {
      circle.addEventListener('click', () => updateRating(index + 1));
    });

    // Tag selection
    const tags = modal.querySelectorAll('.reviews-modal-tag-new');
    tags.forEach(tag => {
      tag.addEventListener('click', () => {
        tags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
      });
    });

    // Character count for textarea
    const textarea = modal.querySelector('#review-text-new');
    const textareaCount = modal.querySelector('#review-char-count');
    if (textarea && textareaCount) {
      // Initialize character count immediately
      const initialLength = textarea.value ? textarea.value.length : 0;
      textareaCount.textContent = `${initialLength} characters`;
      
      // Add input listener
      textarea.addEventListener('input', () => {
        const length = textarea.value.length;
        textareaCount.textContent = `${length} characters`;
      });
    }

    // Character count for title input
    const titleInput = modal.querySelector('#review-title-new');
    const titleCount = modal.querySelector('#title-char-count');
    if (titleInput && titleCount) {
      // Initialize character count immediately
      const initialLength = titleInput.value ? titleInput.value.length : 0;
      titleCount.textContent = `${initialLength} characters`;
      
      // Add input listener
      titleInput.addEventListener('input', () => {
        titleCount.textContent = `${titleInput.value.length} characters`;
      });
    }
  };

  // Update rating function
  window.updateRating = (rating) => {
    const modal = document.querySelector('.reviews-modal-overlay');
    if (!modal) return;
    
    const circles = modal.querySelectorAll('.reviews-modal-rating-circle');
    const ratingText = modal.querySelector('#rating-text');
    const ratingTexts = ['Poor', 'Fair', 'Average', 'Good', 'Excellent'];
    
    if (circles.length > 0) {
      circles.forEach((circle, index) => {
        if (index < rating) {
          circle.classList.add('filled');
        } else {
          circle.classList.remove('filled');
        }
      });
    }
    
    if (ratingText) {
      ratingText.textContent = ratingTexts[rating - 1] || 'Average';
    }
  };

  const handleWriteReviewOld = () => {
    // Create review form
    const modal = document.createElement('div');
    modal.className = 'reviews-modal-overlay';
    modal.innerHTML = `
      <div class="reviews-modal-content-large">
        <h3 class="reviews-modal-title">Write a Review</h3>
        <div class="reviews-modal-section">
          <label class="reviews-modal-rating-label">Rating:</label>
          <div class="reviews-modal-stars" id="rating-stars">
            ${[...Array(5)].map((_, i) => `<span class="reviews-modal-star" data-rating="${i + 1}" onclick="this.style.color='#FFD700'; this.parentElement.querySelectorAll('span').forEach((star, index) => { if(index <= Array.from(this.parentElement.children).indexOf(this)) star.style.color='#FFD700'; else star.style.color='#ddd'; })">★</span>`).join('')}
          </div>
        </div>
        <input 
          type="text" 
          placeholder="Review title..." 
          class="reviews-modal-input"
          id="review-title"
        />
        <textarea 
          placeholder="Write your review..." 
          class="reviews-modal-textarea-large"
          id="review-text"
        ></textarea>
        <div class="reviews-modal-section">
          <label class="reviews-modal-label">Add Photos (Optional):</label>
          <input 
            type="file" 
            id="review-images"
            accept="image/*"
            multiple
            class="reviews-modal-file-input"
          />
          <div id="image-preview" class="reviews-modal-image-preview"></div>
        </div>
        <div class="reviews-modal-buttons">
          <button 
            onclick="this.parentElement.parentElement.parentElement.remove()" 
            class="reviews-modal-button-cancel"
          >Cancel</button>
          <button 
            onclick="window.submitReview()" 
            class="reviews-modal-button-submit"
          >Submit Review</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Add image preview functionality
    const imageInput = modal.querySelector('#review-images');
    const imagePreview = modal.querySelector('#image-preview');
    
    if (imageInput && imagePreview) {
      imageInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        imagePreview.innerHTML = '';
        
        files.forEach((file, index) => {
          if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
              const imageDiv = document.createElement('div');
              imageDiv.className = 'reviews-modal-preview-image';
              imageDiv.innerHTML = `
                <img src="${e.target.result}" alt="Preview ${index + 1}" />
                <button class="reviews-modal-remove-image" onclick="this.parentElement.remove()">×</button>
              `;
              imagePreview.appendChild(imageDiv);
            };
            reader.readAsDataURL(file);
          }
        });
      });
    }
  };

  // Function to submit review
  const submitReview = () => {
    const titleInput = document.getElementById('review-title');
    const textInput = document.getElementById('review-text');
    const starsContainer = document.getElementById('rating-stars');
    const imageInput = document.getElementById('review-images');
    
    if (!titleInput || !textInput || !starsContainer) return;
    
    const title = titleInput.value.trim();
    const text = textInput.value.trim();
    
    // Get selected rating
    const selectedStars = starsContainer.querySelectorAll('.reviews-modal-star[style*="color: rgb(255, 215, 0)"]');
    const rating = selectedStars.length;
    
    if (!title || !text || rating === 0) {
      showCustomPopup('Please fill in all fields and select a rating', 'error');
      return;
    }
    
    // Get uploaded images
    const images = [];
    if (imageInput && imageInput.files) {
      for (let i = 0; i < imageInput.files.length; i++) {
        const file = imageInput.files[i];
        const imageUrl = URL.createObjectURL(file);
        images.push(imageUrl);
      }
    }
    
    // Create new review object
    const newReview = {
      id: Date.now(), // Simple ID generation
      reviewer: {
        name: 'You',
        location: 'Local',
        contributions: 1,
        avatar: null
      },
      rating: rating,
      title: title,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      context: 'SOLO',
      text: text,
      images: images, // Array of image URLs
      writtenDate: `Written ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
      helpful: 0
    };
    
    // Add review to state
    setReviews(prevReviews => [newReview, ...prevReviews]);
    
    // Close modal
    const modal = document.querySelector('.reviews-modal-overlay');
    if (modal) {
      modal.remove();
    }
    
    // Show success message
    showCustomPopup('Review submitted successfully!', 'success');
  };

  // Make submitReview available globally for the onclick handler
  window.submitReview = submitReview;

  // New submit function for the updated modal
  const submitReviewNew = () => {
    const titleInput = document.getElementById('review-title-new');
    const textInput = document.getElementById('review-text-new');
    const ratingContainer = document.getElementById('rating-stars-new');
    const imageInput = document.getElementById('review-images-new');
    const certificationCheckbox = document.getElementById('certification-checkbox');
    
    if (!titleInput || !textInput || !ratingContainer) return;
    
    const title = titleInput.value.trim();
    const text = textInput.value.trim();
    
    // Get selected rating from circles (not stars)
    const filledCircles = ratingContainer.querySelectorAll('.reviews-modal-rating-circle.filled');
    const rating = filledCircles.length;
    
    // Get selected "Who did you go with" tag
    const activeTag = document.querySelector('.reviews-modal-tag-new.active');
    const context = activeTag ? activeTag.getAttribute('data-type').toUpperCase() : 'SOLO';
    
    // Basic validation - just check if fields are filled
    if (!text || text.trim().length === 0) {
      showCustomPopup('Please write a review', 'error');
      return;
    }
    
    if (!title || title.trim().length === 0) {
      showCustomPopup('Please provide a title for your review', 'error');
      return;
    }
    
    if (rating === 0) {
      showCustomPopup('Please select a rating', 'error');
      return;
    }

    if (!certificationCheckbox || !certificationCheckbox.checked) {
      showCustomPopup('Please certify that this review is based on your own experience', 'error');
      return;
    }
    
    // Get uploaded images
    const images = [];
    if (imageInput && imageInput.files && imageInput.files.length > 0) {
      for (let i = 0; i < imageInput.files.length; i++) {
        const file = imageInput.files[i];
        if (file.type.startsWith('image/')) {
          const imageUrl = URL.createObjectURL(file);
          images.push(imageUrl);
        }
      }
    }
    
    // Create new review object
    const newReview = {
      id: Date.now(),
      reviewer: {
        name: 'You',
        location: 'Local',
        contributions: 1,
        avatar: null
      },
      rating: rating,
      title: title,
      date: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
      context: context,
      text: text,
      images: images,
      writtenDate: `Written ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`,
      helpful: 0
    };
    
    // Add review to state
    setReviews(prevReviews => [newReview, ...prevReviews]);
    
    // Close modal
    const modal = document.querySelector('.reviews-modal-overlay');
    if (modal) {
      modal.remove();
    }
    
    // Show success message
    showCustomPopup('Review submitted successfully!', 'success');
  };

  // Make submitReviewNew available globally
  window.submitReviewNew = submitReviewNew;

  // Custom popup modal function
  const showCustomPopup = (message, type = 'error') => {
    // Remove any existing popup
    const existingPopup = document.querySelector('.reviews-custom-popup-overlay');
    if (existingPopup) {
      existingPopup.remove();
    }

    const popup = document.createElement('div');
    popup.className = 'reviews-custom-popup-overlay';
    popup.innerHTML = `
      <div class="reviews-custom-popup ${type}">
        <div class="reviews-custom-popup-icon">
          ${type === 'success' ? '✓' : '⚠'}
        </div>
        <div class="reviews-custom-popup-message">${message}</div>
        <button class="reviews-custom-popup-button" onclick="this.closest('.reviews-custom-popup-overlay').remove()">OK</button>
      </div>
    `;
    document.body.appendChild(popup);

    // Auto-close after 3 seconds for success messages
    if (type === 'success') {
      setTimeout(() => {
        if (popup.parentElement) {
          popup.remove();
        }
      }, 3000);
    }

    // Close on overlay click
    popup.addEventListener('click', (e) => {
      if (e.target === popup) {
        popup.remove();
      }
    });
  };

  const handleFilters = () => {
    // Create filters panel
    const modal = document.createElement('div');
    modal.className = 'reviews-modal-overlay';
    modal.innerHTML = `
      <div class="reviews-modal-content-small">
        <h3 class="reviews-modal-title">Filter Reviews</h3>
        <div class="reviews-modal-section">
          <div id="rating-dropdown"></div>
        </div>
        <div class="reviews-modal-section">
          <div id="language-dropdown"></div>
        </div>
        <div class="reviews-modal-section">
          <label class="reviews-modal-label-flex">
            <input type="checkbox" class="reviews-modal-checkbox" /> With photos only
          </label>
        </div>
        <div class="reviews-modal-buttons-large">
          <button 
            onclick="this.parentElement.parentElement.parentElement.remove()" 
            class="reviews-modal-button-cancel"
          >Cancel</button>
          <button 
            onclick="this.parentElement.parentElement.parentElement.remove()" 
            class="reviews-modal-button-submit"
          >Apply Filters</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    
    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });

    // Create universal dropdowns for the modal
    const ratingDropdown = modal.querySelector('#rating-dropdown');
    const languageDropdown = modal.querySelector('#language-dropdown');
    
    if (ratingDropdown && languageDropdown) {
      // Create rating dropdown
      const ratingContainer = document.createElement('div');
      ratingContainer.innerHTML = `
        <div class="universal-dropdown-container">
          <label class="universal-dropdown-label">Rating:</label>
          <div class="universal-dropdown-wrapper">
            <div class="universal-dropdown-header">
              <span class="universal-dropdown-selected">All ratings</span>
              <svg class="universal-dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6,9 12,15 18,9"></polyline>
              </svg>
            </div>
            <div class="universal-dropdown-options" style="display: none;">
              <div class="universal-dropdown-option selected">All ratings</div>
              <div class="universal-dropdown-option">5 stars only</div>
              <div class="universal-dropdown-option">4+ stars</div>
              <div class="universal-dropdown-option">3+ stars</div>
            </div>
          </div>
        </div>
      `;
      ratingDropdown.appendChild(ratingContainer);

      // Create language dropdown
      const languageContainer = document.createElement('div');
      languageContainer.innerHTML = `
        <div class="universal-dropdown-container">
          <label class="universal-dropdown-label">Language:</label>
          <div class="universal-dropdown-wrapper">
            <div class="universal-dropdown-header">
              <span class="universal-dropdown-selected">All languages</span>
              <svg class="universal-dropdown-arrow" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6,9 12,15 18,9"></polyline>
              </svg>
            </div>
            <div class="universal-dropdown-options" style="display: none;">
              <div class="universal-dropdown-option selected">All languages</div>
              <div class="universal-dropdown-option">English</div>
              <div class="universal-dropdown-option">Spanish</div>
              <div class="universal-dropdown-option">French</div>
            </div>
          </div>
        </div>
      `;
      languageDropdown.appendChild(languageContainer);

      // Add dropdown functionality
      const addDropdownFunctionality = (container) => {
        const header = container.querySelector('.universal-dropdown-header');
        const options = container.querySelector('.universal-dropdown-options');
        const arrow = container.querySelector('.universal-dropdown-arrow');
        const selected = container.querySelector('.universal-dropdown-selected');
        const optionElements = container.querySelectorAll('.universal-dropdown-option');

        header.addEventListener('click', () => {
          const isOpen = options.style.display !== 'none';
          options.style.display = isOpen ? 'none' : 'block';
          arrow.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
        });

        optionElements.forEach(option => {
          option.addEventListener('click', () => {
            // Remove selected class from all options
            optionElements.forEach(opt => opt.classList.remove('selected'));
            // Add selected class to clicked option
            option.classList.add('selected');
            // Update selected text
            selected.textContent = option.textContent;
            // Close dropdown
            options.style.display = 'none';
            arrow.style.transform = 'rotate(0deg)';
          });
        });
      };

      addDropdownFunctionality(ratingContainer);
      addDropdownFunctionality(languageContainer);
    }
  };

  const handleSortChange = () => {
    const options = ['Most recent', 'Most helpful', 'Highest rated', 'Lowest rated'];
    const currentIndex = options.indexOf(sortBy);
    const nextIndex = (currentIndex + 1) % options.length;
    setSortBy(options[nextIndex]);
  };

  const handleMentionClick = (mention) => {
    // Filter reviews by mention
    setSearchQuery(mention);
    // Scroll to reviews
    const reviewsSection = document.querySelector('.reviews-review-card');
    if (reviewsSection) {
      reviewsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleHelpful = () => {
    // Toggle helpful state
    const button = document.querySelector('.reviews-helpful-btn');
    if (button) {
      const span = button.querySelector('span');
      const currentCount = parseInt(span.textContent);
      span.textContent = currentCount + 1;
      button.style.background = '#4CAF50';
      button.style.color = 'white';
    }
  };

  const handleMoreOptions = () => {
    // Create options menu
    const menu = document.createElement('div');
    menu.style.cssText = `
      position: absolute; top: 100%; right: 0; background: white; 
      border: 1px solid #ddd; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      z-index: 1000; min-width: 150px;
    `;
    menu.innerHTML = `
      <div style="padding: 0.5rem 0;">
        <div style="padding: 0.5rem 1rem; cursor: pointer; hover: background: #f8f9fa;" onclick="this.parentElement.parentElement.remove()">Report review</div>
        <div style="padding: 0.5rem 1rem; cursor: pointer; hover: background: #f8f9fa;" onclick="this.parentElement.parentElement.remove()">Share review</div>
        <div style="padding: 0.5rem 1rem; cursor: pointer; hover: background: #f8f9fa;" onclick="this.parentElement.parentElement.remove()">Copy link</div>
      </div>
    `;
    
    const button = document.querySelector('.reviews-more-btn');
    button.style.position = 'relative';
    button.appendChild(menu);
    
    // Remove menu when clicking outside
    setTimeout(() => {
      document.addEventListener('click', () => {
        if (menu.parentElement) {
          menu.remove();
        }
      }, { once: true });
    }, 100);
  };

  const handleShowOriginal = () => {
    // Toggle between translated and original text
    const originalText = "Fantastisches Essen. Lokale Delikatessen, aber dann großartig zubereitet. Der Besitzer schafft die Stimmung. Sie machen dort keine Pizza. Sehr empfehlenswert.";
    const translatedText = sampleReview.text;
    
    const reviewText = document.querySelector('.reviews-review-text');
    const showOriginalLink = document.querySelector('.reviews-show-original');
    
    if (reviewText.textContent === translatedText) {
      reviewText.textContent = originalText;
      showOriginalLink.textContent = 'Show translation';
    } else {
      reviewText.textContent = translatedText;
      showOriginalLink.textContent = 'Show original';
    }
  };

  const handleTransparencyReport = () => {
    // Open transparency report
    window.open('https://www.tripadvisor.com/TransparencyReport', '_blank');
  };

  const ratingBreakdown = [
    { label: 'Excellent', count: 2682, percentage: 80 },
    { label: 'Good', count: 456, percentage: 14 },
    { label: 'Average', count: 134, percentage: 4 },
    { label: 'Poor', count: 45, percentage: 1 },
    { label: 'Terrible', count: 24, percentage: 1 }
  ];

  const aspectRatings = [
    { aspect: 'Service', rating: 4.6 },
    { aspect: 'Food', rating: 4.8 },
    { aspect: 'Value', rating: 4.7 },
    { aspect: 'Atmosphere', rating: 4.5 }
  ];

  const popularMentions = [
    'soup', 'cantucci', 'the owner', 'grilled pecorino', 
    'visiting pienza', 'limited menu', 'vin'
  ];

  const sampleReview = {
    reviewer: {
      name: 'martin',
      location: 'Utrecht',
      contributions: 77,
      avatar: null
    },
    rating: 5,
    title: 'Exceptional',
    date: 'Aug 2025',
    context: 'FRIENDS',
    text: 'Fantastic food. Local delicacies but then great prepared. Owner creates the Mood. They don\'t do pizza there. Highly recommended',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=200&fit=crop',
    writtenDate: 'Written September 11, 2025',
    helpful: 0
  };

  return (
    <div className="reviews-container">
        <div className="reviews-container-inner">
      {/* Top Navigation */}
      <div className="reviews-top-bar">
        <h2 className="reviews-title">Reviews</h2>
         <div className="reviews-top-actions">
           <span className="reviews-tips-link" onClick={handleTipsQA}>Tips/Q&A (38)</span>
           <span className="reviews-all-link" onClick={handleAllReviews}>All reviews ({totalReviews.toLocaleString()})</span>
           <button className="reviews-share-tip-btn" onClick={handleShareTip}>
             <FontAwesomeIcon icon={faLightbulb} />
             <span>Share a tip</span>
           </button>
           <button className="reviews-write-review-btn" onClick={handleWriteReview}>
             <FontAwesomeIcon icon={faPen} />
             <span>Write a review</span>
           </button>
         </div>
      </div>

      {/* Rating Summary */}
      <div className="reviews-rating-summary">
        <div className="reviews-overall-rating">
          <div className="reviews-rating-number">{overallRating}</div>
          <div className="reviews-rating-label">Excellent</div>
          <div className="reviews-rating-stars">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="reviews-star filled"></div>
            ))}
            <span className="reviews-total-count">({totalReviews.toLocaleString()})</span>
          </div>
        </div>

        <div className="reviews-breakdown">
          <div className="reviews-category-breakdown">
            {ratingBreakdown.map((item, index) => (
              <div key={index} className="reviews-breakdown-item">
                <span className="reviews-breakdown-label">{item.label}</span>
                <span className="reviews-breakdown-count">{item.count.toLocaleString()}</span>
                <div className="reviews-breakdown-bar">
                  <div 
                    className={`reviews-breakdown-fill ${item.label.toLowerCase()}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="reviews-aspect-breakdown">
            {aspectRatings.map((item, index) => (
              <div key={index} className="reviews-aspect-item">
                <span className="reviews-aspect-label">{item.aspect}</span>
                <span className="reviews-aspect-rating">{item.rating}</span>
                <div className="reviews-aspect-bar">
                  <div 
                    className="reviews-aspect-fill"
                    style={{ width: `${(item.rating / 5) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All Reviews Section */}
      <div className="reviews-all-section">
        <h3 className="reviews-all-title">All reviews ({totalReviews.toLocaleString()})</h3>
         <p className="reviews-disclaimer">
           Reviews are the subjective opinion of Tripadvisor members and not of Tripadvisor LLC. 
           Tripadvisor performs checks on reviews as part of our industry-leading trust & safety standards. 
           Read our <a href="#" className="reviews-transparency-link" onClick={(e) => {e.preventDefault(); handleTransparencyReport();}}>transparency report</a> to learn more.
         </p>

        {/* Filter and Search Bar */}
         <div className="reviews-filter-bar">
           <button className="reviews-filters-btn" onClick={handleFilters}>
             <FontAwesomeIcon icon={faFilter} />
             <span>Filters (1)</span>
           </button>
           <div className="reviews-sort-dropdown" onClick={handleSortChange}>
             <span>Sort by: {sortBy}</span>
             <FontAwesomeIcon icon={faChevronDown} />
           </div>
          <div className="reviews-search-container">
            <FontAwesomeIcon icon={faSearch} className="reviews-search-icon" />
            <input 
              type="text" 
              placeholder="Search reviews"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="reviews-search-input"
            />
          </div>
        </div>

        {/* Popular Mentions */}
         <div className="reviews-popular-mentions">
           {popularMentions.map((mention, index) => (
             <span key={index} className="reviews-mention-tag" onClick={() => handleMentionClick(mention)}>{mention}</span>
           ))}
         </div>

        {/* Reviews List */}
        {reviews.length > 0 && reviews.map((review) => (
          <div key={review.id} className="reviews-review-card">
            <div className="reviews-review-header">
              <div className="reviews-reviewer-info">
                <div className="reviews-reviewer-avatar">
                  <FontAwesomeIcon icon={faUser} />
                </div>
                <div className="reviews-reviewer-details">
                  <div className="reviews-reviewer-name">{review.reviewer.name}</div>
                  <div className="reviews-reviewer-location">
                    {review.reviewer.location} • {review.reviewer.contributions} contribution{review.reviewer.contributions !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>
              <div className="reviews-review-actions">
                <button className="reviews-helpful-btn" onClick={handleHelpful}>
                  <FontAwesomeIcon icon={faThumbsUp} />
                  <span>{review.helpful}</span>
                </button>
                <button className="reviews-more-btn" onClick={handleMoreOptions}>
                  <FontAwesomeIcon icon={faEllipsis} />
                </button>
              </div>
            </div>

            <div className="reviews-review-rating">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`reviews-star ${i < review.rating ? 'filled' : ''}`}></div>
              ))}
            </div>

            <div className="reviews-review-title">{review.title}</div>
            <div className="reviews-review-meta">
              {review.date} • {review.context}
            </div>

            <div className="reviews-review-text">{review.text}</div>

            {review.images && review.images.length > 0 && (
              <div className="reviews-review-images">
                {review.images.map((image, index) => (
                  <div key={index} className="reviews-review-image">
                    <img src={image} alt={`Review ${index + 1}`} />
                  </div>
                ))}
              </div>
            )}

            <div className="reviews-review-footer">
              <div className="reviews-written-date">{review.writtenDate}</div>
            </div>
          </div>
        ))}

        {/* Sample Review Card */}
        <div className="reviews-review-card">
          <div className="reviews-review-header">
            <div className="reviews-reviewer-info">
              <div className="reviews-reviewer-avatar">
                <FontAwesomeIcon icon={faUser} />
              </div>
              <div className="reviews-reviewer-details">
                <div className="reviews-reviewer-name">{sampleReview.reviewer.name}</div>
                <div className="reviews-reviewer-location">
                  {sampleReview.reviewer.location} • {sampleReview.reviewer.contributions} contributions
                </div>
              </div>
            </div>
             <div className="reviews-review-actions">
               <button className="reviews-helpful-btn" onClick={handleHelpful}>
                 <FontAwesomeIcon icon={faThumbsUp} />
                 <span>{sampleReview.helpful}</span>
               </button>
               <button className="reviews-more-btn" onClick={handleMoreOptions}>
                 <FontAwesomeIcon icon={faEllipsis} />
               </button>
             </div>
          </div>

          <div className="reviews-review-rating">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="reviews-star filled"></div>
            ))}
          </div>

          <div className="reviews-review-title">{sampleReview.title}</div>
          <div className="reviews-review-meta">
            {sampleReview.date} • {sampleReview.context}
          </div>

          <div className="reviews-review-text">{sampleReview.text}</div>

          <div className="reviews-review-image">
            <img src={sampleReview.image} alt="Review" />
          </div>

           <div className="reviews-review-footer">
             <span className="reviews-translation-link">Machine Translated</span>
             <span className="reviews-show-original" onClick={handleShowOriginal}>Show original</span>
             <div className="reviews-written-date">{sampleReview.writtenDate}</div>
           </div>
        </div>
      </div>
    </div>
    </div>
  );
};

export default Reviews;
