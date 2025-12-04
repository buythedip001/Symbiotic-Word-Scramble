import { WordData } from "../types";

// Local Word Database containing words, hints, categories, and difficulty levels
const WORD_DATABASE: WordData[] = [
  // Easy Words
  { word: "APPLE", hint: "A common red or green fruit", category: "Food", difficulty: "Easy" },
  { word: "BEACH", hint: "Sandy shore by the ocean", category: "Nature", difficulty: "Easy" },
  { word: "BOOK", hint: "Contains pages and a story", category: "Objects", difficulty: "Easy" },
  { word: "CAT", hint: "A small domesticated feline", category: "Animals", difficulty: "Easy" },
  { word: "CHAIR", hint: "Something you sit on", category: "Furniture", difficulty: "Easy" },
  { word: "DANCE", hint: "Moving your body to music", category: "Activity", difficulty: "Easy" },
  { word: "DOG", hint: "Man's best friend", category: "Animals", difficulty: "Easy" },
  { word: "GAME", hint: "Played for fun", category: "Activities", difficulty: "Easy" },
  { word: "HAT", hint: "Worn on the head", category: "Clothing", difficulty: "Easy" },
  { word: "HOUSE", hint: "A place where people live", category: "Buildings", difficulty: "Easy" },
  { word: "KITE", hint: "Flies in the wind with a string", category: "Toys", difficulty: "Easy" },
  { word: "LAMP", hint: "Provides light", category: "Furniture", difficulty: "Easy" },
  { word: "MILK", hint: "White liquid from cows", category: "Food", difficulty: "Easy" },
  { word: "MOON", hint: "Orbits the Earth", category: "Space", difficulty: "Easy" },
  { word: "PIZZA", hint: "Italian dish with cheese and tomato", category: "Food", difficulty: "Easy" },
  { word: "RIVER", hint: "A large natural stream of water", category: "Nature", difficulty: "Easy" },
  { word: "SMILE", hint: "Expression of happiness", category: "Emotions", difficulty: "Easy" },
  { word: "TABLE", hint: "Furniture with a flat top", category: "Furniture", difficulty: "Easy" },
  { word: "TREE", hint: "Tall plant with a trunk", category: "Nature", difficulty: "Easy" },

  // Medium Words
  { word: "BANANA", hint: "Long yellow fruit", category: "Food", difficulty: "Medium" },
  { word: "BICYCLE", hint: "Vehicle with two wheels", category: "Transport", difficulty: "Medium" },
  { word: "BRIDGE", hint: "Structure crossing water", category: "Infrastructure", difficulty: "Medium" },
  { word: "CAMERA", hint: "Device for taking photos", category: "Technology", difficulty: "Medium" },
  { word: "CASTLE", hint: "Fortified building for royalty", category: "Buildings", difficulty: "Medium" },
  { word: "CIRCLE", hint: "Round shape", category: "Shapes", difficulty: "Medium" },
  { word: "CLOUD", hint: "White fluffy mass in sky", category: "Nature", difficulty: "Medium" },
  { word: "DESERT", hint: "Dry, sandy region with little rain", category: "Nature", difficulty: "Medium" },
  { word: "DOCTOR", hint: "Person who treats the sick", category: "Profession", difficulty: "Medium" },
  { word: "FOREST", hint: "Large area covered with trees", category: "Nature", difficulty: "Medium" },
  { word: "GALAXY", hint: "System of millions of stars", category: "Space", difficulty: "Medium" },
  { word: "GARDEN", hint: "Place for growing plants", category: "Nature", difficulty: "Medium" },
  { word: "GUITAR", hint: "String instrument", category: "Music", difficulty: "Medium" },
  { word: "ISLAND", hint: "Land surrounded by water", category: "Geography", difficulty: "Medium" },
  { word: "JUNGLE", hint: "Dense tropical forest", category: "Nature", difficulty: "Medium" },
  { word: "MARKET", hint: "Place where goods are sold", category: "Places", difficulty: "Medium" },
  { word: "PLANET", hint: "Celestial body orbiting a star", category: "Space", difficulty: "Medium" },
  { word: "PUZZLE", hint: "Game focusing on problem solving", category: "Games", difficulty: "Medium" },
  { word: "ROBOT", hint: "Automated machine", category: "Technology", difficulty: "Medium" },
  { word: "SCHOOL", hint: "Place for learning", category: "Places", difficulty: "Medium" },
  { word: "SUMMER", hint: "The warmest season", category: "Time", difficulty: "Medium" },
  { word: "TRAIN", hint: "Transport on rails", category: "Transport", difficulty: "Medium" },
  { word: "WINDOW", hint: "Opening in a wall to let in light", category: "Architecture", difficulty: "Medium" },
  { word: "WINTER", hint: "The coldest season", category: "Time", difficulty: "Medium" },

  // Hard Words
  { word: "ADVENTURE", hint: "Exciting or unusual experience", category: "Concepts", difficulty: "Hard" },
  { word: "AIRPLANE", hint: "Vehicle that flies", category: "Transport", difficulty: "Hard" },
  { word: "ASTRONAUT", hint: "Person trained to travel in space", category: "Space", difficulty: "Hard" },
  { word: "BUTTERFLY", hint: "Insect with colorful wings", category: "Animals", difficulty: "Hard" },
  { word: "CALENDAR", hint: "Chart showing days, weeks, months", category: "Time", difficulty: "Hard" },
  { word: "CHOCOLATE", hint: "Sweet food made from cacao", category: "Food", difficulty: "Hard" },
  { word: "COMPUTER", hint: "Electronic device for processing data", category: "Technology", difficulty: "Hard" },
  { word: "DIAMOND", hint: "Precious gemstone", category: "Minerals", difficulty: "Hard" },
  { word: "DINOSAUR", hint: "Extinct prehistoric reptile", category: "Animals", difficulty: "Hard" },
  { word: "ELEPHANT", hint: "Large mammal with a trunk", category: "Animals", difficulty: "Hard" },
  { word: "FESTIVAL", hint: "Celebration or gathering", category: "Events", difficulty: "Hard" },
  { word: "FIREWORKS", hint: "Explosive pyrotechnics used for display", category: "Entertainment", difficulty: "Hard" },
  { word: "HOSPITAL", hint: "Medical facility", category: "Places", difficulty: "Hard" },
  { word: "KANGAROO", hint: "Australian marsupial that hops", category: "Animals", difficulty: "Hard" },
  { word: "LIBRARY", hint: "Place with many books", category: "Places", difficulty: "Hard" },
  { word: "MOUNTAIN", hint: "Large landform stretching above land", category: "Geography", difficulty: "Hard" },
  { word: "ORCHESTRA", hint: "Large group of musicians", category: "Music", difficulty: "Hard" },
  { word: "PAINTING", hint: "Art created with paint", category: "Art", difficulty: "Hard" },
  { word: "PINEAPPLE", hint: "Tropical fruit with spiky skin", category: "Food", difficulty: "Hard" },
  { word: "PYRAMID", hint: "Monumental structure with triangular sides", category: "History", difficulty: "Hard" },
  { word: "RAINBOW", hint: "Multicolored arc in the sky", category: "Nature", difficulty: "Hard" },
  { word: "TELESCOPE", hint: "Instrument to see distant objects", category: "Science", difficulty: "Hard" },
  { word: "UMBRELLA", hint: "Device for protection against rain", category: "Objects", difficulty: "Hard" },
  { word: "VACATION", hint: "Time off work or school", category: "Activity", difficulty: "Hard" },
  { word: "VOLCANO", hint: "Mountain that erupts lava", category: "Geography", difficulty: "Hard" },
  { word: "WATERFALL", hint: "Water flowing over a vertical drop", category: "Nature", difficulty: "Hard" }
];

export const generateWord = async (difficulty: 'Easy' | 'Medium' | 'Hard' = 'Medium'): Promise<WordData> => {
  // Simulate a brief "thinking" time for UI smoothness, though much faster than API
  await new Promise(resolve => setTimeout(resolve, 400));
  
  const candidates = WORD_DATABASE.filter(w => w.difficulty === difficulty);
  
  // Fallback to all words if difficulty specific ones run out (shouldn't happen with full list)
  const pool = candidates.length > 0 ? candidates : WORD_DATABASE;
  
  const randomIndex = Math.floor(Math.random() * pool.length);
  // Return a copy to avoid mutating the database accidentally if we were to modify it
  return { ...pool[randomIndex] };
};