import React from 'react';
import './PlaceRecommendations.css';

const PlaceRecommendations = ({ places, mood, onPlaceSelect, onBack }) => {
  const moodReasoningEngine = {
    happy: { 
      description: "Your joyful energy is perfect for exciting adventures!",
      icon: "😊",
      color: "#28a745"
    },
    sad: { 
      description: "Find peace and comfort in tranquil surroundings",
      icon: "😔",
      color: "#6f42c1"
    },
    angry: { 
      description: "Channel that strong energy into active exploration",
      icon: "😠",
      color: "#dc3545"
    },
    surprised: { 
      description: "Discover amazing wonders that will delight you!",
      icon: "😲",
      color: "#fd7e14"
    },
    neutral: { 
      description: "A perfect blend of relaxation and exploration",
      icon: "😐",
      color: "#6c757d"
    },
    fearful: { 
      description: "Safe and welcoming destinations to ease your mind",
      icon: "😨",
      color: "#e83e8c"
    },
    disgusted: { 
      description: "Refresh your senses with pristine natural beauty",
      icon: "🤢",
      color: "#20c997"
    }
  };

  // Add validation for mood
  const validatedMood = mood && typeof mood === 'string' ? mood.toLowerCase() : 'neutral';
  
  const reasoning = moodReasoningEngine[validatedMood] || moodReasoningEngine.neutral;

  // Enhanced debugging
  console.log('PlaceRecommendations props:', { 
    mood, 
    validatedMood,
    places: places ? `Array with ${places.length} items` : 'No places',
    placesData: places 
  });

  return (
    <div className="place-recommendations">
      {/* Add a debug banner in development */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          background: '#ffeb3b',
          padding: '8px',
          textAlign: 'center',
          fontSize: '12px',
          color: '#333',
          marginBottom: '10px'
        }}>
          Debug: Mood = "{validatedMood}", Places count = {places ? places.length : 0}
        </div>
      )}

      <div className="recommendations-header">
        <button className="back-btn" onClick={onBack}>
          <i className="fas fa-arrow-left"></i>
          Back to Camera
        </button>
        <div className="mood-indicator" style={{ borderColor: reasoning.color }}>
          <span className="mood-emoji">{reasoning.icon}</span>
          <div className="mood-text">
            <h2>Recommended for Your {validatedMood.charAt(0).toUpperCase() + validatedMood.slice(1)} Mood</h2>
            <p className="mood-description">{reasoning.description}</p>
          </div>
        </div>
      </div>

      {places && places.length > 0 ? (
        <>
          <div className="places-grid">
            {places.map((place, index) => (
              <div key={place.id || index} className="place-card">
                <div className="place-image">
                  <img 
                    src={place.image || '/default-place.jpg'} 
                    alt={place.name}
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x200/667eea/ffffff?text=Maharashtra+Travel';
                    }}
                  />
                  <div className="place-overlay">
                    <h3>{place.name}</h3>
                    <span className="place-type">
                      {place.type ? place.type.replace('_', ' ') : 'Destination'}
                    </span>
                    <div className="place-distance">
                      <i className="fas fa-map-marker-alt"></i>
                      {place.distance_from_mumbai || place.distance || 'Various'} from Mumbai
                    </div>
                  </div>
                </div>

                <div className="place-details">
                  <p className="place-description">
                    {place.description || 'A beautiful destination in Maharashtra waiting to be explored.'}
                  </p>
                  
                  {place.highlights && (
                    <div className="place-highlights">
                      <h4>🏞️ Highlights</h4>
                      <div className="highlights-tags">
                        {(place.highlights.slice ? place.highlights.slice(0, 3) : []).map((highlight, idx) => (
                          <span key={idx} className="highlight-tag">{highlight}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {place.activities && (
                    <div className="place-activities">
                      <h4>🎯 Activities</h4>
                      <div className="activities-tags">
                        {(place.activities.slice ? place.activities : []).map((activity, idx) => (
                          <span key={idx} className="activity-tag">{activity}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="place-meta">
                    <div className="meta-item">
                      <i className="fas fa-clock"></i>
                      <span>Best: {place.best_time || 'All year'}</span>
                    </div>
                    <div className="meta-item">
                      <i className="fas fa-rupee-sign"></i>
                      <span>
                        Budget: ₹
                        {place.budget_range ? 
                          `${place.budget_range.mid_range?.min || '1000'} - ₹${place.budget_range.mid_range?.max || '5000'}` 
                          : '1000 - 5000'
                        }
                      </span>
                    </div>
                    {place.tags && (
                      <div className="meta-item">
                        <i className="fas fa-tags"></i>
                        <span>{(place.tags.slice ? place.tags.slice(0, 2) : []).join(', ')}</span>
                      </div>
                    )}
                  </div>

                  {place.mood_associations && (
                    <div className="mood-match" style={{ backgroundColor: `${reasoning.color}15` }}>
                      <i className="fas fa-heart" style={{ color: reasoning.color }}></i>
                      <span>
                        Perfect for: {Array.isArray(place.mood_associations) ? 
                        place.mood_associations.join(', ') : 'Various moods'}
                      </span>
                    </div>
                  )}

                  <button 
                    className="show-plan-btn"
                    onClick={() => onPlaceSelect(place)}
                    style={{ 
                      background: `linear-gradient(135deg, ${reasoning.color}, ${reasoning.color}dd)`
                    }}
                  >
                    <i className="fas fa-map-marked-alt"></i>
                    Show My Travel Plan
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="recommendations-footer">
            <p>
              💡 <strong>Pro Tip:</strong> These {places.length} destinations are intelligently matched 
              to your <strong>{validatedMood}</strong> mood using our AI reasoning engine
            </p>
          </div>
        </>
      ) : (
        <div className="no-places">
          <i className="fas fa-search"></i>
          <h3>No places found for {validatedMood} mood</h3>
          <p>Try analyzing your mood again or check back later for more destinations.</p>
          <button className="back-btn secondary" onClick={onBack}>
            <i className="fas fa-redo"></i>
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default PlaceRecommendations;