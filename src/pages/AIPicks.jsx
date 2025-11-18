import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import AIPicksHeroBanner from '../components/AIPicksHeroBanner/AIPicksHeroBanner'
import AIPickFilter from '../components/AIPickFilter/AIPickFilter'
import RecipeSuggestion from '../components/RecipeSuggestion/RecipeSuggestion'
import RecipeCards from '../components/RecipeCards/RecipeCards'
import RecipeCardsHorizontal from '../components/RecipeCardsHorizontal/RecipeCardsHorizontal'
import TasteSurveyModal from '../components/TasteSurveyModal/TasteSurveyModal'
import PersonalizeModal from '../components/PersonalizeModal/PersonalizeModal'
import './AIPicks.css'

function AIPicks() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showTasteSurvey, setShowTasteSurvey] = useState(false);
  const [showPersonalizeModal, setShowPersonalizeModal] = useState(false);
  const [recipeSuggestion, setRecipeSuggestion] = useState(null);
  const [filteredRecipes, setFilteredRecipes] = useState(null);

  useEffect(() => {
    const isSignedIn = sessionStorage.getItem('isSignedIn') === '1';
    // Check both sessionStorage and localStorage for subscription
    const hasSubscription = sessionStorage.getItem('hasSubscription') === '1' || localStorage.getItem('hasSubscription') === '1';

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
  }, [location.state, navigate]);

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
      <AIPickFilter 
        setRecipeSuggestion={setRecipeSuggestion} 
        setFilteredRecipes={setFilteredRecipes} 
      />
      <RecipeSuggestion recipeSuggestion={recipeSuggestion} />
      <RecipeCards filteredRecipes={filteredRecipes} />
      <RecipeCardsHorizontal filteredRecipes={filteredRecipes} />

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
