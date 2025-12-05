import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { getUserSubscription } from '../api'
import AIPicksHeroBanner from '../components/AIPicksHeroBanner/AIPicksHeroBanner'
import AIPickFilter from '../components/AIPickFilter/AIPickFilter'
import RecipeSuggestion from '../components/RecipeSuggestion/RecipeSuggestion'
import RecipeCards from '../components/RecipeCards/RecipeCards'
import RecipeCardsHorizontal from '../components/RecipeCardsHorizontal/RecipeCardsHorizontal'
import AISuggestionsProfile from '../components/AISuggestionsProfile/AISuggestionsProfile'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import PersonalizeModal from '../components/PersonalizeModal/PersonalizeModal'
import './AIPicks.css'

function AIPicks() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [showTasteSurvey, setShowTasteSurvey] = useState(false);
  const [showPersonalizeModal, setShowPersonalizeModal] = useState(false);
  const [recipeSuggestion, setRecipeSuggestion] = useState(null);
  const [filteredRecipes, setFilteredRecipes] = useState(null);
  const [subscriptionChecked, setSubscriptionChecked] = useState(false);

  // Fetch user subscription
  useEffect(() => {
    const fetchUserSubscription = async () => {
      const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
      
      if (!isSignedIn) {
        setSubscriptionChecked(true);
        return;
      }

      try {
        const data = await getUserSubscription();
        
        // Handle different response formats
        let subscription = null;
        
        if (typeof data === 'string') {
          try {
            subscription = JSON.parse(data);
          } catch (e) {
            subscription = null;
          }
        } else if (data && data.data) {
          subscription = data.data;
        } else if (data && data.subscription) {
          subscription = data.subscription;
        } else {
          subscription = data;
        }
        
        // If subscription exists and is active, set subscription flag
        if (subscription) {
          const isActive = subscription.status === 'active' || subscription.is_active || subscription.active || true;
          if (isActive) {
            sessionStorage.setItem('hasSubscription', '1');
            localStorage.setItem('hasSubscription', '1');
          } else {
            sessionStorage.removeItem('hasSubscription');
            localStorage.removeItem('hasSubscription');
          }
        } else {
          // No subscription found
          sessionStorage.removeItem('hasSubscription');
          localStorage.removeItem('hasSubscription');
        }
      } catch (err) {
        console.error('Error fetching user subscription:', err);
        // On error, keep existing storage state
      } finally {
        setSubscriptionChecked(true);
      }
    };

    fetchUserSubscription();
  }, []);

  useEffect(() => {
    if (!subscriptionChecked) return;

    const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
    // Check both sessionStorage and localStorage for subscription
    const hasSubscription = sessionStorage.getItem('hasSubscription') === '1' || localStorage.getItem('hasSubscription') === '1';

    // Check URL query parameter first
    const tasteSurveyParam = searchParams.get('tasteSurvey');
    if (tasteSurveyParam === 'true' || tasteSurveyParam === '1') {
      setShowTasteSurvey(true);
      // Remove query parameter from URL without page reload
      searchParams.delete('tasteSurvey');
      setSearchParams(searchParams, { replace: true });
      return;
    }

    // First, check if user should see the survey (after completing payment)
    if (location.state?.showTasteSurvey) {
      setShowTasteSurvey(true);
      window.history.replaceState({}, document.title);
      return;
    }

    // If not signed in, show PersonalizeModal first
    if (!isSignedIn) {
      setShowPersonalizeModal(true);
      return;
    }

    // If signed in but no subscription, go to pricing
    if (!hasSubscription) {
      try {
        sessionStorage.setItem('tasteOriginPath', '/ai-picks');
      } catch {}
      navigate('/pricing', { replace: true });
      return;
    }

    // If user has subscription and no survey needed, open AI Picks directly
    setShowTasteSurvey(false);
    try { 
      sessionStorage.setItem('didSkipTasteSurvey', '1');
      // Ensure subscription flag is maintained in both storages
      sessionStorage.setItem('hasSubscription', '1');
      localStorage.setItem('hasSubscription', '1');
    } catch {}
  }, [location.state, navigate, subscriptionChecked, searchParams, setSearchParams]);

  const handleStartSurvey = () => {
    setShowTasteSurvey(false);
    alert('Survey started! This would typically navigate to a survey page.');
  };

  const handleCloseSurvey = () => {
    setShowTasteSurvey(false);
    try { sessionStorage.setItem('didSkipTasteSurvey', '1'); } catch {}
  };

  const handleClosePersonalizeModal = () => {
    setShowPersonalizeModal(false);
    // Navigate to join-now when modal is closed via button click
    navigate('/join-now', { replace: true, state: { from: '/ai-picks' } });
  };

  return (
    <div className="ai-picks-page">
      <AIPicksHeroBanner />
      <RecipeCards filteredRecipes={filteredRecipes} />
      <RecipeCardsHorizontal filteredRecipes={filteredRecipes} />
      <AISuggestionsProfile />
      <AIPickFilter 
        setRecipeSuggestion={setRecipeSuggestion} 
        setFilteredRecipes={setFilteredRecipes} 
      />

      <TasteSurveyModal
        isOpen={showTasteSurvey}
        onClose={handleCloseSurvey}
        onStartSurvey={handleStartSurvey}
      />

      <PersonalizeModal
        isOpen={showPersonalizeModal}
        onClose={handleClosePersonalizeModal}
      />
    </div>
  )
}

export default AIPicks
