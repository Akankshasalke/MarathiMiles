import React, { useState, useCallback } from 'react';
import FaceRecognition from './FaceRecognition';
import PlaceRecommendations from './PlaceRecommendations';
import TravelPlan from './TravelPlan';
import { getRecommendedPlaces, generateTravelPlan } from '../../services/travelLogic';
import './MoodRecommendation.css';

const MoodRecommendation = () => {
  const [currentStep, setCurrentStep] = useState('welcome');
  const [detectedMood, setDetectedMood] = useState(null);
  const [recommendedPlaces, setRecommendedPlaces] = useState([]);
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [travelPlan, setTravelPlan] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleMoodDetected = useCallback(async (mood) => {
    setDetectedMood(mood);
    setIsLoading(true);
    
    try {
      const places = await getRecommendedPlaces(mood);
      setRecommendedPlaces(places);
      setCurrentStep('recommendations');
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handlePlaceSelect = (place) => {
    setSelectedPlace(place);
    const plan = generateTravelPlan(place);
    setTravelPlan(plan);
    setCurrentStep('plan');
  };

  const restartProcess = () => {
    setCurrentStep('welcome');
    setDetectedMood(null);
    setRecommendedPlaces([]);
    setSelectedPlace(null);
    setTravelPlan(null);
  };

  const backToRecommendations = () => {
    setCurrentStep('recommendations');
    setTravelPlan(null);
  };

  return (
    <div className="mood-recommendation">
      <div className="mood-container">
        {currentStep === 'welcome' && (
          <div className="welcome-step">
            <div className="welcome-content">
              <h1>AI-Powered Maharashtra Travel Guide</h1>
              <p>Let AI analyze your mood and suggest perfect destinations across Maharashtra with detailed travel plans!</p>
              
              <div className="features-grid">
                <div className="feature-card">
                  <i className="fas fa-brain"></i>
                  <h3>Smart Mood Analysis</h3>
                  <p>Advanced AI matches your expression with ideal destinations</p>
                </div>
                <div className="feature-card">
                  <i className="fas fa-database"></i>
                  <h3>Real Maharashtra Data</h3>
                  <p>Comprehensive database of 50+ tourist places across Maharashtra</p>
                </div>
                <div className="feature-card">
                  <i className="fas fa-route"></i>
                  <h3>Detailed Itineraries</h3>
                  <p>Complete travel plans with routes, stays, and accurate budgets</p>
                </div>
              </div>

              <button 
                className="start-btn"
                onClick={() => setCurrentStep('camera')}
              >
                <i className="fas fa-camera"></i>
                Start Mood Analysis
              </button>

              <div className="stats-preview">
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Destinations</span>
                </div>
                <div className="stat">
                  <span className="stat-number">6</span>
                  <span className="stat-label">Mood Types</span>
                </div>
                <div className="stat">
                  <span className="stat-number">₹3K+</span>
                  <span className="stat-label">Budget Plans</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'camera' && (
          <FaceRecognition 
            onMoodDetected={handleMoodDetected}
            onBack={() => setCurrentStep('welcome')}
            isLoading={isLoading}
          />
        )}

        {currentStep === 'recommendations' && recommendedPlaces.length > 0 && (
          <PlaceRecommendations 
            places={recommendedPlaces}
            mood={detectedMood}
            onPlaceSelect={handlePlaceSelect}
            onBack={() => setCurrentStep('camera')}
          />
        )}

        {currentStep === 'plan' && travelPlan && (
          <TravelPlan 
            plan={travelPlan}
            onRestart={restartProcess}
            onBack={backToRecommendations}
          />
        )}
      </div>
    </div>
  );
};

export default MoodRecommendation;