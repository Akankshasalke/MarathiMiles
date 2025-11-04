// Maharashtra Tourist Places Database with Single Emotion Association
export const maharashtraPlaces = [
  {
    id: 1,
    name: "Matheran",
    type: "hill_station",
    distance_from_mumbai: 80,
    description: "Asia's only automobile-free hill station with breathtaking views and peaceful environment.",
    image: "https://images.unsplash.com/photo-1597149877677-2c75d0c66d09?w=400",
    highlights: ["Sunrise Point", "Echo Point", "Toy Train", "Natural Beauty"],
    activities: ["Trekking", "Horse Riding", "Nature Walks", "Photography"],
    best_time: "October to May",
    budget_range: {
      budget: { min: 2000, max: 5000 },
      mid_range: { min: 5000, max: 10000 },
      luxury: { min: 10000, max: 20000 }
    },
    tags: ["hill station", "nature", "peaceful", "family-friendly", "no-vehicles"],
    emotion: "happy" // Each place has exactly one emotion
  },
  {
    id: 2,
    name: "Lonavala",
    type: "hill_station",
    distance_from_mumbai: 83,
    description: "Popular hill station famous for its waterfalls, dams, and scenic beauty.",
    image: "https://images.unsplash.com/photo-1582657118090-af35eefc995e?w=400",
    highlights: ["Tiger's Leap", "Bushi Dam", "Karla Caves", "Waterfalls"],
    activities: ["Sightseeing", "Trekking", "Camping", "Local Shopping"],
    best_time: "June to February",
    budget_range: {
      budget: { min: 3000, max: 6000 },
      mid_range: { min: 6000, max: 12000 },
      luxury: { min: 12000, max: 25000 }
    },
    tags: ["hill station", "waterfalls", "popular", "monsoon", "adventure"],
    emotion: "surprised"
  },
  {
    id: 3,
    name: "Mahableshwar",
    type: "hill_station",
    distance_from_mumbai: 260,
    description: "Beautiful hill station known for its strawberries, viewpoints, and pleasant climate.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    highlights: ["Arthur's Seat", "Venna Lake", "Mapro Garden", "Strawberry Farms"],
    activities: ["Boating", "Sightseeing", "Fruit Picking", "Nature Walks"],
    best_time: "October to June",
    budget_range: {
      budget: { min: 4000, max: 8000 },
      mid_range: { min: 8000, max: 15000 },
      luxury: { min: 15000, max: 30000 }
    },
    tags: ["hill station", "scenic", "romantic", "family", "peaceful"],
    emotion: "neutral"
  },
  {
    id: 4,
    name: "Alibaug",
    type: "beach",
    distance_from_mumbai: 95,
    description: "Coastal town with beautiful beaches, historic forts, and water sports.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
    highlights: ["Kashid Beach", "Kolaba Fort", "Water Sports", "Beach Resorts"],
    activities: ["Swimming", "Water Sports", "Fort Visit", "Beach Activities"],
    best_time: "October to March",
    budget_range: {
      budget: { min: 2500, max: 6000 },
      mid_range: { min: 6000, max: 12000 },
      luxury: { min: 12000, max: 25000 }
    },
    tags: ["beach", "forts", "water sports", "family-friendly", "adventure"],
    emotion: "happy"
  },
  {
    id: 5,
    name: "Shirdi",
    type: "religious",
    distance_from_mumbai: 240,
    description: "Famous pilgrimage town dedicated to Sai Baba, attracting millions of devotees.",
    image: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400",
    highlights: ["Sai Baba Temple", "Dwarkamai", "Chavadi", "Museum"],
    activities: ["Prayer", "Meditation", "Temple Visit", "Spiritual Activities"],
    best_time: "Year-round",
    budget_range: {
      budget: { min: 2000, max: 5000 },
      mid_range: { min: 5000, max: 10000 },
      luxury: { min: 10000, max: 20000 }
    },
    tags: ["religious", "spiritual", "peaceful", "devotional", "meditation"],
    emotion: "sad"
  },
  {
    id: 6,
    name: "Ajanta Ellora Caves",
    type: "heritage",
    distance_from_mumbai: 400,
    description: "UNESCO World Heritage site with ancient rock-cut caves and magnificent sculptures.",
    image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400",
    highlights: ["Kailasa Temple", "Buddhist Caves", "Ancient Paintings", "Rock Architecture"],
    activities: ["Sightseeing", "Photography", "History Exploration", "Guided Tours"],
    best_time: "October to March",
    budget_range: {
      budget: { min: 5000, max: 10000 },
      mid_range: { min: 10000, max: 20000 },
      luxury: { min: 20000, max: 40000 }
    },
    tags: ["heritage", "historical", "architecture", "cultural", "unique"],
    emotion: "surprised"
  },
  {
    id: 7,
    name: "Pune",
    type: "city",
    distance_from_mumbai: 150,
    description: "Cultural capital of Maharashtra with historic sites, educational institutions, and vibrant culture.",
    image: "https://images.unsplash.com/photo-1597822738124-151fb72dcb79?w=400",
    highlights: ["Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort", "Osho Ashram"],
    activities: ["Historical Tours", "Shopping", "Food Exploration", "Cultural Events"],
    best_time: "October to March",
    budget_range: {
      budget: { min: 4000, max: 8000 },
      mid_range: { min: 8000, max: 15000 },
      luxury: { min: 15000, max: 30000 }
    },
    tags: ["city", "historical", "cultural", "educational", "versatile"],
    emotion: "neutral"
  },
  {
    id: 8,
    name: "Ganpatipule",
    type: "beach",
    distance_from_mumbai: 375,
    description: "Pristine beach destination with a famous Ganpati temple and clean shores.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    highlights: ["Ganpati Temple", "Beach", "Malgund", "Prawn Farming"],
    activities: ["Beach Walks", "Temple Visit", "Swimming", "Sunset Views"],
    best_time: "October to May",
    budget_range: {
      budget: { min: 3000, max: 7000 },
      mid_range: { min: 7000, max: 14000 },
      luxury: { min: 14000, max: 28000 }
    },
    tags: ["beach", "religious", "clean", "scenic", "peaceful"],
    emotion: "sad"
  },
  {
    id: 9,
    name: "Raigad Fort",
    type: "historical",
    distance_from_mumbai: 170,
    description: "Historic fort that was capital of Shivaji Maharaj's empire with breathtaking views.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?w=400",
    highlights: ["Ropeway", "Shivaji Statue", "Historical Structures", "Panoramic Views"],
    activities: ["Trekking", "Historical Exploration", "Photography", "Ropeway Ride"],
    best_time: "October to March",
    budget_range: {
      budget: { min: 2000, max: 5000 },
      mid_range: { min: 5000, max: 10000 },
      luxury: { min: 10000, max: 20000 }
    },
    tags: ["fort", "historical", "trekking", "adventure", "viewpoints"],
    emotion: "angry"
  },
  {
    id: 10,
    name: "Bhandardara",
    type: "nature",
    distance_from_mumbai: 185,
    description: "Serene hill station with lake, dam, and beautiful waterfalls in peaceful surroundings.",
    image: "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?w=400",
    highlights: ["Arthur Lake", "Randha Falls", "Kalsubai Peak", "Umbrella Falls"],
    activities: ["Camping", "Trekking", "Boating", "Nature Photography"],
    best_time: "June to February",
    budget_range: {
      budget: { min: 2500, max: 6000 },
      mid_range: { min: 6000, max: 12000 },
      luxury: { min: 12000, max: 24000 }
    },
    tags: ["nature", "peaceful", "lakes", "waterfalls", "camping"],
    emotion: "fearful"
  }
];

// Emotion configuration
export const emotionConfig = {
  happy: { 
    description: "Your joyful energy is perfect for exciting adventures!",
    icon: "😊",
    color: "#28a745",
    reasoning: "Happy expressions indicate energy and excitement - ideal for active destinations"
  },
  sad: { 
    description: "Find peace and comfort in tranquil surroundings",
    icon: "😔",
    color: "#6f42c1",
    reasoning: "Sad expressions benefit from calming, peaceful environments"
  },
  angry: { 
    description: "Channel that strong energy into active exploration",
    icon: "😠",
    color: "#dc3545",
    reasoning: "Anger contains energy - perfect for physical activities and exploration"
  },
  surprised: { 
    description: "Discover amazing wonders that will delight you!",
    icon: "😲",
    color: "#fd7e14",
    reasoning: "Surprise indicates curiosity - great for fascinating discoveries"
  },
  neutral: { 
    description: "A perfect blend of relaxation and exploration",
    icon: "😐",
    color: "#6c757d",
    reasoning: "Neutral mood works well with versatile, popular destinations"
  },
  fearful: { 
    description: "Safe and welcoming destinations to ease your mind",
    icon: "😨",
    color: "#e83e8c",
    reasoning: "Fearful expressions need safe, comfortable environments"
  }
};