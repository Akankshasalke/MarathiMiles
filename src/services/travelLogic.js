import { maharashtraPlaces, emotionConfig } from './maharashtraData.js';

// Get recommended places based on emotion
export const getRecommendedPlaces = (emotion) => {
  console.log('🔍 Getting recommendations for emotion:', emotion);
  
  // Filter places that match the exact emotion
  const recommended = maharashtraPlaces.filter(place => 
    place.emotion === emotion
  );
  
  console.log(`🎯 Found ${recommended.length} recommendations for ${emotion} emotion:`, 
    recommended.map(p => p.name));
  
  return recommended;
};

// Generate travel plan
export const generateTravelPlan = (place, userLocation = null) => {
  const duration = calculateDuration(place.type, place.distance_from_mumbai);
  const distance = userLocation ? calculateRealDistance(userLocation, place) : place.distance_from_mumbai;
  
  const transportation = generateTransportOptions(distance);
  const recommendedTransport = getRecommendedTransport(distance);

  const budget_breakdown = {
    transportation: recommendedTransport.cost * 2,
    accommodation: place.budget_range.mid_range.min * (duration.includes('3') ? 2 : 1),
    food: Math.floor(place.budget_range.mid_range.min * 0.4),
    activities: Math.floor(place.budget_range.mid_range.min * 0.3),
    miscellaneous: 1000
  };

  const total_budget = Object.values(budget_breakdown).reduce((a, b) => a + b, 0);

  return {
    place,
    duration,
    distance,
    transportation,
    recommendedTransport,
    budget_breakdown,
    total_budget,
    best_time: place.best_time,
    itinerary: generateDynamicItinerary(place, duration, distance),
    accommodation: [
      { type: 'Budget Hotel', price: place.budget_range.budget.min, rating: 3.5, features: ['Basic Amenities', 'Central Location'] },
      { type: 'Mid-range Hotel', price: place.budget_range.mid_range.min, rating: 4.2, features: ['Comfortable', 'Good Service', 'Restaurant'] },
      { type: 'Luxury Resort', price: place.budget_range.luxury.min, rating: 4.7, features: ['Premium', 'Spa', 'Pool', 'Fine Dining'] }
    ],
    food_options: getFoodOptions(place.type),
    tips: getTravelTips(place)
  };
};

// Helper functions
const calculateDuration = (type, distance) => {
  if (distance > 300) return '3 Days 2 Nights';
  if (type === 'hill_station') return '3 Days 2 Nights';
  if (type === 'historical' && distance > 200) return '3 Days 2 Nights';
  return '2 Days 1 Night';
};

const calculateRealDistance = (userLocation, place) => {
  return place.distance_from_mumbai;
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
      recommended: distance > 200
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
      recommended: distance > 400,
      available: distance > 300
    }
  ].filter(option => option.available !== false);
};

const getRecommendedTransport = (distance) => {
  const options = generateTransportOptions(distance);
  return options.find(opt => opt.recommended) || options[0];
};

const generateDynamicItinerary = (place, duration, distance) => {
  const travelTime = Math.floor(distance / 60);
  const hasMultipleDays = duration.includes('3');

  const baseItinerary = [];

  // Day 1
  const day1Activities = [];
  if (travelTime > 4) {
    day1Activities.push(`Start early morning from your location`);
    day1Activities.push(`Travel to ${place.name} (${travelTime}-${travelTime + 2} hours journey)`);
    day1Activities.push(`Check into accommodation and freshen up`);
    day1Activities.push(`Evening: Explore local area and ${place.highlights[0] || 'nearby attractions'}`);
  } else {
    day1Activities.push(`Morning departure from your location`);
    day1Activities.push(`Reach ${place.name} by afternoon`);
    day1Activities.push(`Check in and have lunch`);
    day1Activities.push(`Visit ${place.highlights[0] || 'main attraction'} and ${place.highlights[1] || 'local market'}`);
  }
  baseItinerary.push(`Day 1: ${day1Activities.join(' → ')}`);

  // Day 2
  const day2Activities = [];
  if (place.type === 'hill_station') {
    day2Activities.push(`Morning: Sunrise view and breakfast`);
    day2Activities.push(`Explore ${place.highlights.slice(0, 2).join(' and ')}`);
    day2Activities.push(`Afternoon: ${place.activities.includes('Trekking') ? 'Light trekking' : 'Local sightseeing'}`);
    day2Activities.push(`Evening: ${place.tags.includes('scenic') ? 'Sunset photography' : 'Relax at accommodation'}`);
  } else if (place.type === 'beach') {
    day2Activities.push(`Morning: Beach walk and swimming`);
    day2Activities.push(`Water sports and beach activities`);
    day2Activities.push(`Afternoon: Visit ${place.highlights.find(h => h.includes('Fort')) || 'local attractions'}`);
    day2Activities.push(`Evening: Beachside dinner and relaxation`);
  } else {
    day2Activities.push(`Morning: ${place.highlights[0] || 'Main attraction'}`);
    day2Activities.push(`Afternoon: ${place.highlights[1] || 'Local exploration'}`);
    day2Activities.push(`Evening: ${place.activities[0] || 'Relaxation time'}`);
  }

  if (hasMultipleDays) {
    baseItinerary.push(`Day 2: ${day2Activities.join(' → ')}`);
    
    // Day 3
    const day3Activities = [];
    day3Activities.push(`Morning: Visit remaining spots like ${place.highlights.slice(-1)[0]}`);
    day3Activities.push(`Breakfast and check-out`);
    day3Activities.push(`Leisure time for last-minute exploration`);
    day3Activities.push(`Afternoon: Start return journey to your location`);
    baseItinerary.push(`Day 3: ${day3Activities.join(' → ')}`);
  } else {
    day2Activities.push(`Evening: Start return journey to your location`);
    baseItinerary.push(`Day 2: ${day2Activities.join(' → ')}`);
  }

  return baseItinerary;
};

const getFoodOptions = (type) => {
  const foodMap = {
    hill_station: ['Local Maharashtrian Cuisine', 'Street Food', 'Multi-cuisine Restaurants', 'Traditional Thali Meals'],
    beach: ['Fresh Seafood', 'Beachside Shacks', 'Local Coastal Cuisine', 'Fish Thali'],
    religious: ['Vegetarian Thali', 'Prasad', 'Local Delicacies', 'Satvik Food'],
    historical: ['Traditional Maharashtrian Food', 'Local Street Food', 'Heritage Restaurant Dining'],
    city: ['Multi-cuisine Options', 'Fine Dining', 'Street Food', 'Local Specialties'],
    nature: ['Picnic Options', 'Local Village Food', 'Traditional Cuisine', 'Organic Food']
  };
  
  return foodMap[type] || foodMap.hill_station;
};

const getTravelTips = (place) => {
  const tips = [
    'Carry comfortable walking shoes',
    'Book accommodation in advance during peak season',
    'Keep local emergency numbers handy',
    'Carry cash as digital payments might not be available everywhere'
  ];
  
  if (place.tags.includes('hill station')) {
    tips.push('Carry warm clothes as temperatures can drop significantly');
  }
  
  if (place.tags.includes('beach')) {
    tips.push('Carry sunscreen, hats, and beach essentials');
  }
  
  if (place.tags.includes('trekking')) {
    tips.push('Carry water bottles and energy snacks for treks');
  }
  
  return tips;
};

// Get emotion configuration
export const getEmotionConfig = (emotion) => {
  return emotionConfig[emotion] || emotionConfig.neutral;
};