import React, { useState, useEffect } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import AIPicksHeroBanner from '../components/AIPicksHeroBanner/AIPicksHeroBanner'
import AIPickFilter from '../components/AIPickFilter/AIPickFilter'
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
  const [filteredRecipes, setFilteredRecipes] = useState([
    // Dummy recipe data
    { id: 1, title: 'Spaghetti Carbonara', image: '/dummy/spaghetti.jpg' },
    { id: 2, title: 'Chicken Salad', image: '/dummy/chicken-salad.jpg' },
  ]);
  const [subscriptionChecked, setSubscriptionChecked] = useState(false);

  useEffect(() => {
    // Dummy authentication & subscription check
    const isSignedIn = true; // change to false to test modal
    const hasSubscription = true; // dummy subscription

    // Save dummy subscription to sessionStorage
    sessionStorage.setItem('hasSubscription', hasSubscription ? '1' : '0');
    localStorage.setItem('hasSubscription', hasSubscription ? '1' : '0');

    setSubscriptionChecked(true);
  }, []);

  useEffect(() => {
    if (!subscriptionChecked) return;

    const isSignedIn = true; // dummy signed-in
    const hasSubscription = sessionStorage.getItem('hasSubscription') === '1' || localStorage.getItem('hasSubscription') === '1';

    // Check URL query parameter first
    const tasteSurveyParam = searchParams.get('tasteSurvey');
    if (tasteSurveyParam === 'true' || tasteSurveyParam === '1') {
      setShowTasteSurvey(true);
      searchParams.delete('tasteSurvey');
      setSearchParams(searchParams, { replace: true });
      return;
    }

    if (location.state?.showTasteSurvey) {
      setShowTasteSurvey(true);
      window.history.replaceState({}, document.title);
      return;
    }

    if (!isSignedIn) {
      setShowPersonalizeModal(true);
      return;
    }

    if (!hasSubscription) {
      try { sessionStorage.setItem('tasteOriginPath', '/ai-picks'); } catch {}
      navigate('/pricing', { replace: true });
      return;
    }

    setShowTasteSurvey(false);
    try { 
      sessionStorage.setItem('didSkipTasteSurvey', '1');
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