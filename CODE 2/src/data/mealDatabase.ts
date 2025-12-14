export interface Meal {
  id: string;
  name: string;
  description: string;
  targetEmotions: string[];
  moodGoal: 'comfort' | 'calm' | 'balance' | 'neutral' | 'energize';
  ingredients: string[];
  cookingMethod: string;
  plating: string;
  serving: string;
  nutritionalBenefits: string[];
  priceRange: 'budget' | 'moderate' | 'premium' | 'luxury';
  dietaryTags: string[];
  occasion?: string[];
  preparationTime: number;
  emotionalImpact: string;
}

export const mealDatabase: Meal[] = [
  {
    id: 'comfort-bowl-001',
    name: 'Serotonin Sunrise Bowl',
    description: 'A warming bowl designed to naturally boost serotonin levels and provide deep comfort',
    targetEmotions: ['sad', 'depressed', 'lonely', 'grief'],
    moodGoal: 'comfort',
    ingredients: [
      'Wild salmon (omega-3 rich)',
      'Quinoa with turmeric',
      'Roasted sweet potato',
      'Avocado slices',
      'Spinach and kale mix',
      'Pumpkin seeds',
      'Dark chocolate drizzle (70% cacao)',
      'Lemon-tahini dressing'
    ],
    cookingMethod: 'Gently grilled salmon, roasted vegetables at 400°F, fresh assembly',
    plating: 'Served in a warm ceramic bowl with ingredients arranged in a sunrise pattern, garnished with edible flowers',
    serving: 'Accompanied by chamomile tea and served with soft lighting',
    nutritionalBenefits: [
      'Omega-3 fatty acids for brain health',
      'Tryptophan for serotonin production',
      'Complex carbs for stable mood',
      'Magnesium for relaxation'
    ],
    priceRange: 'premium',
    dietaryTags: ['gluten-free', 'dairy-free', 'pescatarian'],
    preparationTime: 25,
    emotionalImpact: 'Provides gentle mood elevation and emotional warmth'
  },
  {
    id: 'calm-plate-002',
    name: 'Zen Garden Meditation Plate',
    description: 'A carefully balanced meal to promote inner peace and reduce anxiety',
    targetEmotions: ['anxious', 'stressed', 'overwhelmed', 'restless'],
    moodGoal: 'calm',
    ingredients: [
      'Miso-glazed cod',
      'Jasmine rice with coconut',
      'Steamed bok choy',
      'Cucumber ribbons',
      'Edamame',
      'Pickled ginger',
      'Sesame seeds',
      'Green tea reduction'
    ],
    cookingMethod: 'Steamed and lightly seared, minimal processing to preserve nutrients',
    plating: 'Minimalist presentation on white porcelain, arranged like a zen garden',
    serving: 'Served with green tea and soft instrumental music',
    nutritionalBenefits: [
      'L-theanine for relaxation',
      'B-vitamins for nervous system',
      'Probiotics for gut-brain connection',
      'Lean protein for stability'
    ],
    priceRange: 'moderate',
    dietaryTags: ['gluten-free', 'dairy-free', 'pescatarian'],
    preparationTime: 20,
    emotionalImpact: 'Promotes deep relaxation and mental clarity'
  },
  {
    id: 'balance-fusion-003',
    name: 'Equilibrium Fusion',
    description: 'A perfectly balanced meal to restore emotional equilibrium for happy individuals',
    targetEmotions: ['happy', 'excited', 'euphoric'],
    moodGoal: 'neutral',
    ingredients: [
      'Grilled chicken breast',
      'Brown rice pilaf',
      'Roasted Mediterranean vegetables',
      'Mixed greens',
      'Olive tapenade',
      'Feta cheese crumbles',
      'Lemon herb vinaigrette',
      'Fresh herbs'
    ],
    cookingMethod: 'Grilled and roasted with Mediterranean herbs, balanced cooking techniques',
    plating: 'Symmetrical presentation emphasizing balance and harmony',
    serving: 'Room temperature serving with still water infused with cucumber',
    nutritionalBenefits: [
      'Balanced macronutrients',
      'Antioxidants for brain protection',
      'Healthy fats for hormone balance',
      'Fiber for digestive health'
    ],
    priceRange: 'moderate',
    dietaryTags: ['gluten-free', 'mediterranean'],
    preparationTime: 30,
    emotionalImpact: 'Maintains emotional stability without overstimulation'
  },
  {
    id: 'anger-cooler-004',
    name: 'Cooling Flames Plate',
    description: 'A cooling, anti-inflammatory meal designed to soothe anger and frustration',
    targetEmotions: ['angry', 'frustrated', 'irritated', 'rage'],
    moodGoal: 'calm',
    ingredients: [
      'Chilled cucumber soup',
      'Grilled white fish',
      'Cooling mint and yogurt sauce',
      'Steamed broccoli',
      'Basmati rice with cardamom',
      'Fresh berries',
      'Coconut water reduction',
      'Cooling herbs (mint, cilantro)'
    ],
    cookingMethod: 'Gentle steaming and grilling, emphasis on cooling preparation methods',
    plating: 'Cool color palette with blue and white ceramics, flowing presentation',
    serving: 'Served chilled with ice water and cooling essential oil aromatherapy',
    nutritionalBenefits: [
      'Anti-inflammatory compounds',
      'Cooling foods in TCM',
      'Magnesium for muscle relaxation',
      'Hydrating ingredients'
    ],
    priceRange: 'moderate',
    dietaryTags: ['gluten-free', 'pescatarian', 'cooling'],
    preparationTime: 25,
    emotionalImpact: 'Reduces internal heat and promotes emotional cooling'
  },
  {
    id: 'emptiness-fill-005',
    name: 'Soul Nourishment Bowl',
    description: 'A deeply nourishing meal to fill emotional emptiness with warmth and satisfaction',
    targetEmotions: ['empty', 'numb', 'disconnected', 'void'],
    moodGoal: 'comfort',
    ingredients: [
      'Slow-cooked beef stew',
      'Creamy mashed cauliflower',
      'Roasted root vegetables',
      'Bone broth base',
      'Fresh thyme and rosemary',
      'Sourdough bread',
      'Grass-fed butter',
      'Warming spices (cinnamon, nutmeg)'
    ],
    cookingMethod: 'Slow-cooked for hours, emphasis on traditional comfort cooking',
    plating: 'Rustic, homestyle presentation in deep bowls, family-style feeling',
    serving: 'Served hot with herbal tea blend and warm lighting',
    nutritionalBenefits: [
      'Collagen for gut healing',
      'B-vitamins for energy',
      'Iron for vitality',
      'Warming spices for circulation'
    ],
    priceRange: 'moderate',
    dietaryTags: ['comfort-food', 'warming'],
    preparationTime: 45,
    emotionalImpact: 'Provides deep nourishment and emotional filling'
  },
  {
    id: 'fear-courage-006',
    name: 'Courage Builder Plate',
    description: 'An empowering meal designed to build confidence and reduce fear',
    targetEmotions: ['fearful', 'anxious', 'insecure', 'worried'],
    moodGoal: 'balance',
    ingredients: [
      'Grilled lion\'s mane mushrooms',
      'Quinoa power bowl',
      'Roasted beets and carrots',
      'Pumpkin seed pesto',
      'Dark leafy greens',
      'Goji berries',
      'Adaptogenic herb blend',
      'Golden turmeric dressing'
    ],
    cookingMethod: 'High-heat grilling and roasting to enhance flavors and nutrients',
    plating: 'Bold, colorful presentation with strong geometric patterns',
    serving: 'Served with energizing herbal tea and uplifting music',
    nutritionalBenefits: [
      'Lion\'s mane for cognitive function',
      'Adaptogens for stress resilience',
      'Antioxidants for brain protection',
      'Plant protein for strength'
    ],
    priceRange: 'premium',
    dietaryTags: ['vegan', 'superfood', 'adaptogenic'],
    preparationTime: 35,
    emotionalImpact: 'Builds inner strength and reduces anxiety'
  },
  {
    id: 'guilt-release-007',
    name: 'Forgiveness Garden Salad',
    description: 'A light, cleansing meal to help release guilt and promote self-forgiveness',
    targetEmotions: ['guilty', 'shameful', 'regretful'],
    moodGoal: 'balance',
    ingredients: [
      'Mixed organic greens',
      'Grilled chicken or tofu',
      'Fresh herbs (parsley, basil)',
      'Cherry tomatoes',
      'Cucumber',
      'Lemon vinaigrette',
      'Sprouted seeds',
      'Edible flowers'
    ],
    cookingMethod: 'Fresh and raw preparation, minimal cooking for purity',
    plating: 'Clean, fresh presentation emphasizing natural beauty',
    serving: 'Served with lemon water and soft natural lighting',
    nutritionalBenefits: [
      'Detoxifying greens',
      'Vitamin C for immune support',
      'Fiber for cleansing',
      'Light protein for balance'
    ],
    priceRange: 'budget',
    dietaryTags: ['vegan-option', 'raw', 'cleansing'],
    preparationTime: 15,
    emotionalImpact: 'Promotes emotional cleansing and self-acceptance'
  },
  {
    id: 'love-celebration-008',
    name: 'Heart\'s Desire Tasting',
    description: 'A romantic, indulgent meal to celebrate love and connection',
    targetEmotions: ['in-love', 'romantic', 'passionate'],
    moodGoal: 'balance',
    ingredients: [
      'Pan-seared duck breast',
      'Pomegranate reduction',
      'Roasted figs',
      'Arugula and radicchio',
      'Goat cheese mousse',
      'Candied walnuts',
      'Rose petal garnish',
      'Champagne vinaigrette'
    ],
    cookingMethod: 'Elegant French techniques, precise temperature control',
    plating: 'Romantic presentation with heart-shaped elements and rose petals',
    serving: 'Candlelight service with rose aromatherapy',
    nutritionalBenefits: [
      'Iron for energy',
      'Antioxidants from pomegranate',
      'Healthy fats from nuts',
      'Mood-supporting nutrients'
    ],
    priceRange: 'luxury',
    dietaryTags: ['romantic', 'gourmet'],
    occasion: ['anniversary', 'date-night', 'valentine'],
    preparationTime: 40,
    emotionalImpact: 'Enhances romantic feelings while maintaining emotional balance'
  }
];

export const vegetarianAlternatives = {
  'Wild salmon': 'Grilled portobello mushroom',
  'Cod': 'Firm tofu or tempeh',
  'Chicken breast': 'Seasoned tempeh or seitan',
  'Beef stew': 'Hearty lentil and vegetable stew',
  'Duck breast': 'Roasted eggplant with balsamic glaze'
};

export const dietaryFilters = {
  vegetarian: ['vegetarian', 'vegan'],
  vegan: ['vegan'],
  glutenFree: ['gluten-free'],
  dairyFree: ['dairy-free'],
  halal: ['halal'],
  kosher: ['kosher'],
  pescatarian: ['pescatarian']
};