import React, { useState, useEffect } from 'react';
import './TravelPlan.css';

const TravelPlan = ({ plan, onRestart, onBack }) => {
  const [currentTab, setCurrentTab] = useState('overview');
  const [userLocation, setUserLocation] = useState(null);
  const [calculatedDistance, setCalculatedDistance] = useState(null);
  const [transportOptions, setTransportOptions] = useState([]);
  const [isCalculating, setIsCalculating] = useState(true);

  // Destination coordinates mapping
  const destinationCoordinates = {
    "Matheran": { lat: 18.9856, lng: 73.2759 },
    "Lonavala": { lat: 18.7522, lng: 73.4057 },
    "Mahableshwar": { lat: 17.9300, lng: 73.6400 },
    "Alibaug": { lat: 18.6414, lng: 72.8722 },
    "Shirdi": { lat: 19.7656, lng: 74.4773 },
    "Ajanta Ellora Caves": { lat: 20.0267, lng: 75.1780 },
    "Pune": { lat: 18.5204, lng: 73.8567 },
    "Ganpatipule": { lat: 17.1449, lng: 73.2669 },
    "Raigad Fort": { lat: 18.2350, lng: 73.4450 },
    "Bhandardara": { lat: 19.5300, lng: 73.7700 }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  useEffect(() => {
    if (userLocation && plan.place) {
      calculateDistanceAndTransport();
    }
  }, [userLocation, plan.place]);

  const getUserLocation = () => {
    if (navigator.geolocation) {
      setIsCalculating(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          console.log('📍 User location detected:', latitude, longitude);
        },
        (error) => {
          console.log('📍 Location access denied, using Mumbai as default');
          // Default to Mumbai coordinates
          setUserLocation({ latitude: 19.0760, longitude: 72.8777 });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000
        }
      );
    } else {
      setUserLocation({ latitude: 19.0760, longitude: 72.8777 });
    }
  };

  // Calculate distance using Haversine formula
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return Math.round(distance);
  };

  const calculateDistanceAndTransport = () => {
    if (!userLocation || !plan.place) return;

    setIsCalculating(true);
    
    try {
      // Get destination coordinates
      const destination = destinationCoordinates[plan.place.name];
      
      let distance;
      if (destination) {
        // Calculate actual distance using Haversine formula
        distance = calculateDistance(
          userLocation.latitude,
          userLocation.longitude,
          destination.lat,
          destination.lng
        );
        console.log(`📏 Calculated distance: ${distance} km from your location to ${plan.place.name}`);
      } else {
        // Fallback to predefined distance if coordinates not available
        distance = plan.place.distance_from_mumbai;
        console.log(`📏 Using predefined distance: ${distance} km`);
      }
      
      setCalculatedDistance(distance);
      
      // Generate transport options based on calculated distance
      const options = generateTransportOptions(distance);
      setTransportOptions(options);
      
    } catch (error) {
      console.error('❌ Error calculating distance:', error);
      // Fallback to predefined distance
      const fallbackDistance = plan.place.distance_from_mumbai;
      setCalculatedDistance(fallbackDistance);
      const options = generateTransportOptions(fallbackDistance);
      setTransportOptions(options);
    } finally {
      setIsCalculating(false);
    }
  };

  const generateTransportOptions = (distance) => {
    const baseTrainCost = Math.floor(distance * 8);
    const baseBusCost = Math.floor(distance * 6);
    const baseCarCost = Math.floor(distance * 12);
    
    const travelTimeHours = Math.floor(distance / 50);
    const minTime = Math.max(1, travelTimeHours - 2);
    const maxTime = travelTimeHours + 2;

    return [
      { 
        type: 'Train', 
        cost: baseTrainCost,
        duration: `${minTime}-${maxTime} hours`,
        description: 'Most economical option',
        features: ['Comfortable seating', 'Food available', 'Scenic route'],
        recommended: distance > 200 && distance <= 600
      },
      { 
        type: 'Bus', 
        cost: baseBusCost,
        duration: `${minTime}-${maxTime} hours`,
        description: 'Direct and convenient',
        features: ['AC coaches', 'Multiple stops', 'Comfortable'],
        recommended: distance <= 300
      },
      { 
        type: 'Car', 
        cost: baseCarCost,
        duration: `${Math.floor(minTime * 0.8)}-${Math.floor(maxTime * 0.8)} hours`,
        description: 'Most flexible option',
        features: ['Door-to-door', 'Flexible timing', 'Personal space'],
        recommended: distance <= 200
      },
      { 
        type: 'Flight', 
        cost: Math.floor(distance * 25),
        duration: `1-2 hours + transit`,
        description: 'Fastest for long distances',
        features: ['Quickest option', 'Comfortable', 'Time-saving'],
        recommended: distance > 600,
        available: distance > 400
      }
    ].filter(option => option.available !== false);
  };

  const getRecommendedTransport = () => {
    if (!transportOptions.length) return null;
    
    // Find the recommended option, or default to the first available
    const recommended = transportOptions.find(opt => opt.recommended) || transportOptions[0];
    return recommended;
  };

  const sharePlan = () => {
    const actualDistance = calculatedDistance || plan.place.distance_from_mumbai;
    const planText = `My ${plan.duration} Travel Plan to ${plan.place.name}:
📍 Destination: ${plan.place.name}
💰 Total Budget: ₹${(plan.total_budget + plan.budget_breakdown.miscellaneous).toLocaleString()}
📅 Duration: ${plan.duration}
🚗 Distance: ${actualDistance} km from your location
🎯 Best Time: ${plan.best_time}

Highlights: ${plan.place.highlights.slice(0, 3).join(', ')}

Share this amazing plan!`;

    if (navigator.share) {
      navigator.share({
        title: `Travel Plan: ${plan.place.name}`,
        text: planText,
        url: window.location.href,
      })
      .catch(() => {
        // Fallback to clipboard
        navigator.clipboard.writeText(planText);
        alert('Travel plan copied to clipboard! 📋');
      });
    } else {
      navigator.clipboard.writeText(planText);
      alert('Travel plan copied to clipboard! 📋');
    }
  };

  // Helper functions for itinerary
  const extractActivities = (dayText) => {
    const activities = dayText.split('→');
    return activities.length > 1 ? activities : [dayText];
  };

  const getActivityTime = (activityIndex, dayNumber, totalDays) => {
    const times = {
      1: ['06:00 AM', '10:00 AM', '02:00 PM', '06:00 PM'],
      2: ['08:00 AM', '11:00 AM', '03:00 PM', '07:00 PM'],
      3: ['07:00 AM', '10:00 AM', '01:00 PM', '04:00 PM']
    };
    
    const dayTimes = times[dayNumber] || times[1];
    return dayTimes[activityIndex] || dayTimes[dayTimes.length - 1];
  };

  const totalBudget = plan.total_budget + plan.budget_breakdown.miscellaneous;
  const recommendedTransport = getRecommendedTransport();
  const displayDistance = calculatedDistance || plan.place.distance_from_mumbai;

  return (
    <div className="travel-plan">
      <div className="plan-header">
        <div className="plan-nav">
          <button className="back-btn" onClick={onBack}>
            <i className="fas fa-arrow-left"></i>
            Back to Places
          </button>
          <button className="restart-btn" onClick={onRestart}>
            <i className="fas fa-redo"></i>
            Start Over
          </button>
        </div>
        
        <h2>Your {plan.duration} Travel Plan</h2>
        <div className="destination-header">
          <img src={plan.place.image} alt={plan.place.name} className="destination-image" />
          <div className="destination-info">
            <h3>{plan.place.name}</h3>
            <p className="destination-description">{plan.place.description}</p>
            <div className="destination-meta">
              <span className="meta-badge">
                <i className="fas fa-clock"></i>
                {plan.duration}
              </span>
              <span className="meta-badge">
                <i className="fas fa-rupee-sign"></i>
                ₹{totalBudget.toLocaleString()}
              </span>
              <span className="meta-badge">
                <i className="fas fa-map-marker-alt"></i>
                {isCalculating ? (
                  <span className="calculating-distance">
                    <i className="fas fa-spinner fa-spin"></i>
                    Calculating...
                  </span>
                ) : (
                  `${displayDistance} km from your location`
                )}
              </span>
              {userLocation && (
                <span className="meta-badge location-badge">
                  <i className="fas fa-location-dot"></i>
                  {userLocation.latitude === 19.0760 && userLocation.longitude === 72.8777 
                    ? "Mumbai (Default)" 
                    : "Your location detected"}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="plan-tabs">
        <button 
          className={`tab-btn ${currentTab === 'overview' ? 'active' : ''}`}
          onClick={() => setCurrentTab('overview')}
        >
          <i className="fas fa-eye"></i>
          Overview
        </button>
        <button 
          className={`tab-btn ${currentTab === 'itinerary' ? 'active' : ''}`}
          onClick={() => setCurrentTab('itinerary')}
        >
          <i className="fas fa-route"></i>
          Itinerary
        </button>
        <button 
          className={`tab-btn ${currentTab === 'budget' ? 'active' : ''}`}
          onClick={() => setCurrentTab('budget')}
        >
          <i className="fas fa-calculator"></i>
          Budget
        </button>
        <button 
          className={`tab-btn ${currentTab === 'transport' ? 'active' : ''}`}
          onClick={() => setCurrentTab('transport')}
        >
          <i className="fas fa-bus"></i>
          Transport
        </button>
        <button 
          className={`tab-btn ${currentTab === 'stay' ? 'active' : ''}`}
          onClick={() => setCurrentTab('stay')}
        >
          <i className="fas fa-hotel"></i>
          Stay & Food
        </button>
      </div>

      <div className="plan-content">
        {currentTab === 'overview' && (
          <div className="tab-content">
            <div className="overview-grid">
              <div className="overview-card">
                <h4>🚗 Recommended Transport</h4>
                {recommendedTransport && (
                  <div className="recommended-transport">
                    <div className="transport-main">
                      <span className="transport-type">{recommendedTransport.type}</span>
                      <span className="transport-cost">₹{recommendedTransport.cost}</span>
                    </div>
                    <div className="transport-details">
                      <span className="transport-duration">{recommendedTransport.duration}</span>
                      <p className="transport-description">{recommendedTransport.description}</p>
                      <div className="transport-features">
                        {recommendedTransport.features.map((feature, idx) => (
                          <span key={idx} className="feature-tag">✓ {feature}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                <button 
                  className="view-all-transport-btn"
                  onClick={() => setCurrentTab('transport')}
                >
                  View All Transport Options
                </button>
              </div>

              <div className="overview-card">
                <h4>📅 Best Time to Visit</h4>
                <p className="best-time">{plan.best_time}</p>
                <div className="weather-tips">
                  <h5>Weather Tips:</h5>
                  <ul>
                    {plan.place.tags?.includes('monsoon') && (
                      <li>🌧️ Perfect for monsoon lovers</li>
                    )}
                    {plan.place.tags?.includes('hill station') && (
                      <li>⛰️ Pleasant weather year-round</li>
                    )}
                    {plan.place.tags?.includes('beach') && (
                      <li>☀️ Ideal for beach activities</li>
                    )}
                    {plan.place.tags?.includes('historical') && (
                      <li>🏛️ Comfortable for exploring</li>
                    )}
                  </ul>
                </div>
              </div>

              <div className="overview-card">
                <h4>💡 Travel Tips</h4>
                <ul className="tips-list">
                  {plan.tips?.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'itinerary' && (
          <div className="tab-content">
            <div className="itinerary-header">
              <h4>🗓️ Your Personalized Itinerary</h4>
              <p className="itinerary-subtitle">
                {plan.duration} plan from your location • {displayDistance} km journey
              </p>
            </div>
            
            <div className="itinerary-timeline">
              {plan.itinerary?.map((day, idx) => {
                const dayNumber = idx + 1;
                const isTravelDay = day.includes('Travel') || day.includes('journey');
                const isLastDay = dayNumber === plan.itinerary.length;
                
                return (
                  <div key={idx} className="timeline-item">
                    <div className="timeline-marker">
                      <span className="day-number">Day {dayNumber}</span>
                      {isTravelDay && <i className="fas fa-car timeline-icon"></i>}
                      {!isTravelDay && <i className="fas fa-map-marked-alt timeline-icon"></i>}
                    </div>
                    <div className="timeline-content">
                      <div className="timeline-day">
                        <h5>Day {dayNumber}</h5>
                        <p>{day.split(': ')[1]}</p>
                      </div>
                      
                      {/* Activity breakdown */}
                      <div className="activity-breakdown">
                        {extractActivities(day).map((activity, activityIdx) => (
                          <div key={activityIdx} className="activity-item">
                            <span className="activity-time">{getActivityTime(activityIdx, dayNumber, plan.itinerary.length)}</span>
                            <span className="activity-text">{activity}</span>
                          </div>
                        ))}
                      </div>

                      {/* Day-specific tips */}
                      {dayNumber === 1 && (
                        <div className="timeline-tip">
                          <i className="fas fa-lightbulb"></i>
                          Start early to avoid traffic and make the most of your first day
                        </div>
                      )}
                      
                      {isLastDay && (
                        <div className="timeline-tip">
                          <i className="fas fa-lightbulb"></i>
                          Plan your return journey considering traffic and weather conditions
                        </div>
                      )}
                      
                      {day.includes('Trekking') && (
                        <div className="timeline-tip">
                          <i className="fas fa-hiking"></i>
                          Wear comfortable shoes and carry water for trekking activities
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="itinerary-notes">
              <h5>📝 Important Notes:</h5>
              <ul>
                <li>All timings are approximate and may vary based on traffic and weather</li>
                <li>Carry necessary medications and first-aid kit</li>
                <li>Keep your accommodation details and emergency contacts handy</li>
                <li>Stay hydrated and take breaks during long journeys</li>
                <li>Distance calculated from your current location: {displayDistance} km</li>
              </ul>
            </div>
          </div>
        )}

        {currentTab === 'budget' && (
          <div className="tab-content">
            <div className="budget-summary">
              <h4>Total Estimated Budget: ₹{totalBudget.toLocaleString()}</h4>
              <p className="budget-note">Based on mid-range preferences from your current location ({displayDistance} km away)</p>
              
              <div className="budget-breakdown">
                <div className="budget-item">
                  <span className="budget-category">Transportation</span>
                  <span className="budget-amount">₹{plan.budget_breakdown.transportation}</span>
                  <div className="budget-bar">
                    <div 
                      className="budget-fill transportation" 
                      style={{width: `${(plan.budget_breakdown.transportation / totalBudget) * 100}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="budget-item">
                  <span className="budget-category">Accommodation</span>
                  <span className="budget-amount">₹{plan.budget_breakdown.accommodation}</span>
                  <div className="budget-bar">
                    <div 
                      className="budget-fill accommodation" 
                      style={{width: `${(plan.budget_breakdown.accommodation / totalBudget) * 100}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="budget-item">
                  <span className="budget-category">Food & Dining</span>
                  <span className="budget-amount">₹{plan.budget_breakdown.food}</span>
                  <div className="budget-bar">
                    <div 
                      className="budget-fill food" 
                      style={{width: `${(plan.budget_breakdown.food / totalBudget) * 100}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="budget-item">
                  <span className="budget-category">Activities</span>
                  <span className="budget-amount">₹{plan.budget_breakdown.activities}</span>
                  <div className="budget-bar">
                    <div 
                      className="budget-fill activities" 
                      style={{width: `${(plan.budget_breakdown.activities / totalBudget) * 100}%`}}
                    ></div>
                  </div>
                </div>
                
                <div className="budget-item">
                  <span className="budget-category">Miscellaneous</span>
                  <span className="budget-amount">₹{plan.budget_breakdown.miscellaneous}</span>
                  <div className="budget-bar">
                    <div 
                      className="budget-fill miscellaneous" 
                      style={{width: `${(plan.budget_breakdown.miscellaneous / totalBudget) * 100}%`}}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'transport' && (
          <div className="tab-content">
            <div className="transport-options">
              <h4>🚗 Available Transport Options</h4>
              <p className="transport-subtitle">From your current location to {plan.place.name} ({displayDistance} km)</p>
              
              <div className="transport-grid">
                {transportOptions.map((option, idx) => (
                  <div key={idx} className={`transport-card ${option.recommended ? 'recommended' : ''}`}>
                    <div className="transport-header">
                      <span className="transport-type">{option.type}</span>
                      {option.recommended && (
                        <span className="recommended-badge">Recommended</span>
                      )}
                    </div>
                    <div className="transport-details">
                      <div className="transport-cost">₹{option.cost}</div>
                      <div className="transport-duration">{option.duration}</div>
                      <p className="transport-description">{option.description}</p>
                      <div className="transport-features">
                        {option.features.map((feature, idx) => (
                          <span key={idx} className="feature-tag">✓ {feature}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentTab === 'stay' && (
          <div className="tab-content">
            <div className="stay-food-grid">
              <div className="stay-options">
                <h4>🏨 Accommodation Options</h4>
                {plan.accommodation?.map((stay, idx) => (
                  <div key={idx} className="stay-option">
                    <div className="stay-info">
                      <span className="stay-type">{stay.type}</span>
                      <span className="stay-price">₹{stay.price}/night</span>
                    </div>
                    <div className="stay-details">
                      <div className="stay-rating">
                        {'★'.repeat(Math.floor(stay.rating))}
                        {'☆'.repeat(5 - Math.floor(stay.rating))}
                        <span className="rating-text">({stay.rating})</span>
                      </div>
                      <div className="stay-features">
                        {stay.features?.map((feature, idx) => (
                          <span key={idx} className="feature-tag small">✓ {feature}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="food-options">
                <h4>🍽️ Food Options</h4>
                <ul className="food-list">
                  {plan.food_options?.map((food, idx) => (
                    <li key={idx}>
                      <i className="fas fa-utensils"></i>
                      {food}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="plan-actions">
        <button className="share-plan-btn" onClick={sharePlan}>
          <i className="fas fa-share-alt"></i>
          Share This Plan
        </button>
      </div>

      {/* Loading overlay */}
      {isCalculating && (
        <div className="loading-overlay">
          <div className="loading-content">
            <div className="loading-spinner"></div>
            <h3>Calculating Distance...</h3>
            <p>Getting your precise location and calculating travel distance</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelPlan;