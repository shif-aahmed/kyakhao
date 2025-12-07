import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TasteSurveyCompletion from '../components/TasteSurveyCompletion/TasteSurveyCompletion';

const SurveyCompletion = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [surveyData, setSurveyData] = useState(null);

  useEffect(() => {
    // Get survey data from location state if available
    if (location.state?.surveyData) {
      setSurveyData(location.state.surveyData);
    }
  }, [location]);

  const handleClose = () => {
    navigate('/');
  };

  const handleEditPreferences = () => {
    // Navigate to survey or preferences page
    navigate('/');
  };

  return (
    <TasteSurveyCompletion
      isOpen={true}
      onClose={handleClose}
      onEditPreferences={handleEditPreferences}
      surveyData={surveyData}
    />
  );
};

export default SurveyCompletion;

