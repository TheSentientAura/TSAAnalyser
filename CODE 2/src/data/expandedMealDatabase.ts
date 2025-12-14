export interface NutritionalBenefit {
  nutrient: string;
  function: string;
  scientificBasis: string;
}

export interface SetMeal {
  starter: string;
  main: string;
  dessert: string;
  drink: string;
}

export interface EnhancedMeal {
  id: string;
  name: string;
  description: string;
  targetEmotion: string;
  moodGoal: 'comfort' | 'balance' | 'calm' | 'energize' | 'clarity' | 'maintain';
  image: string;
  price: number;
  priceCategory: 'budget' | 'moderate' | 'premium' | 'luxury';
  
  // Nutritional Science
  keyNutrients: string[];
  nutritionalBenefits: NutritionalBenefit[];
  scientificRationale: string;
  
  // Complete Set Meal
  setMeal: SetMeal;
  
  // Dietary Information
  dietaryTags: string[];
  allergens: string[];
  preparationTime: string;
  calories: number;
  
  // Sensory Experience
  texture: string;
  temperature: 'warm' | 'cool' | 'room temperature';
  flavor: string;
  aromatherapy: string;
}

export const expandedMealDatabase: EnhancedMeal[] = [
  // SADNESS → COMFORT (3 options)
  {
    id: 'sunshine-comfort-bowl',
    name: 'Sunshine Comfort Bowl',
    description: 'A scientifically-crafted bowl designed to boost serotonin production through optimal tryptophan and complex carbohydrate pairing.',
    targetEmotion: 'sadness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800&h=600&fit=crop',
    price: 28,
    priceCategory: 'moderate',
    keyNutrients: ['Tryptophan', 'Complex Carbohydrates', 'Omega-3', 'Magnesium', 'Vitamin B6'],
    nutritionalBenefits: [
      {
        nutrient: 'Tryptophan + Complex Carbs',
        function: 'Serotonin Production',
        scientificBasis: 'Carbohydrates trigger insulin release, clearing competing amino acids and allowing tryptophan to cross the blood-brain barrier'
      }
    ],
    scientificRationale: 'Combines serotonin-boosting nutrients with warm, comforting textures.',
    setMeal: {
      starter: 'Golden Bone Broth with Ginger & Miso',
      main: 'Turmeric Quinoa Bowl with Sweet Potato, Black Beans & Soft-Poached Egg',
      dessert: '70% Dark Chocolate Avocado Mousse',
      drink: 'Chamomile-Honey Tea with Lemon'
    },
    dietaryTags: ['vegetarian', 'gluten-free', 'high-protein'],
    allergens: ['eggs', 'sesame'],
    preparationTime: '25 minutes',
    calories: 650,
    texture: 'Creamy, soft, with gentle crunch',
    temperature: 'warm',
    flavor: 'Earthy, nutty, with bright citrus notes',
    aromatherapy: 'Turmeric and ginger create warming scents'
  },
  {
    id: 'cozy-mac-cheese',
    name: 'Cozy Mac & Cheese Deluxe',
    description: 'Ultimate comfort food with mood-boosting dairy proteins and tryptophan-rich ingredients.',
    targetEmotion: 'sadness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=800&h=600&fit=crop',
    price: 24,
    priceCategory: 'moderate',
    keyNutrients: ['Tryptophan', 'Calcium', 'Vitamin D', 'Protein'],
    nutritionalBenefits: [
      {
        nutrient: 'Dairy Proteins',
        function: 'Mood Enhancement',
        scientificBasis: 'Casein releases casomorphins which have calming, mood-lifting effects'
      }
    ],
    scientificRationale: 'Nostalgic comfort food triggers positive memories while providing mood-supporting nutrients.',
    setMeal: {
      starter: 'Creamy Tomato Soup with Fresh Basil',
      main: 'Truffle Mac & Cheese with Breadcrumb Topping',
      dessert: 'Warm Chocolate Chip Cookie with Vanilla Ice Cream',
      drink: 'Warm Vanilla Milk with Cinnamon'
    },
    dietaryTags: ['vegetarian', 'comfort-food'],
    allergens: ['dairy', 'gluten', 'eggs'],
    preparationTime: '30 minutes',
    calories: 780,
    texture: 'Creamy, rich, indulgent',
    temperature: 'warm',
    flavor: 'Rich, cheesy, nostalgic',
    aromatherapy: 'Vanilla and cinnamon for emotional warmth'
  },
  {
    id: 'healing-ramen-bowl',
    name: 'Healing Miso Ramen Bowl',
    description: 'Japanese-inspired comfort bowl with umami-rich broth and mood-supporting ingredients.',
    targetEmotion: 'sadness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&h=600&fit=crop',
    price: 26,
    priceCategory: 'moderate',
    keyNutrients: ['Probiotics', 'B-Vitamins', 'Amino Acids', 'Zinc'],
    nutritionalBenefits: [
      {
        nutrient: 'Miso Probiotics',
        function: 'Gut-Brain Axis Support',
        scientificBasis: 'Fermented foods support beneficial gut bacteria that produce mood-regulating neurotransmitters'
      }
    ],
    scientificRationale: 'Warm broth provides comfort while probiotics support the gut-brain connection.',
    setMeal: {
      starter: 'Edamame with Sea Salt',
      main: 'Miso Ramen with Soft-Boiled Egg, Mushrooms & Seaweed',
      dessert: 'Matcha Mochi Ice Cream',
      drink: 'Warm Genmaicha Tea'
    },
    dietaryTags: ['probiotic', 'umami-rich'],
    allergens: ['soy', 'eggs', 'gluten', 'shellfish'],
    preparationTime: '35 minutes',
    calories: 620,
    texture: 'Silky broth, tender noodles',
    temperature: 'warm',
    flavor: 'Umami-rich, savory, comforting',
    aromatherapy: 'Miso and ginger for grounding'
  },

  // ANGER → CALM (3 options)
  {
    id: 'zen-garden-salad',
    name: 'Zen Garden Restoration Salad',
    description: 'Cooling, anti-inflammatory meal rich in magnesium and omega-3s to reduce physiological arousal.',
    targetEmotion: 'anger',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    price: 35,
    priceCategory: 'premium',
    keyNutrients: ['Magnesium', 'Omega-3', 'Potassium', 'Vitamin E'],
    nutritionalBenefits: [
      {
        nutrient: 'Magnesium from Spinach',
        function: 'Nervous System Relaxation',
        scientificBasis: 'Magnesium acts as nature\'s calcium channel blocker, reducing muscle tension'
      }
    ],
    scientificRationale: 'Anti-inflammatory nutrients reduce the "heat" of anger while crunchy textures offer safe release.',
    setMeal: {
      starter: 'Chilled Cucumber-Mint Gazpacho',
      main: 'Wild Salmon over Mixed Greens with Avocado & Almonds',
      dessert: 'Frozen Coconut-Lime Sorbet',
      drink: 'Iced Green Tea with Lemon'
    },
    dietaryTags: ['anti-inflammatory', 'omega-3 rich', 'cooling'],
    allergens: ['fish', 'tree nuts', 'soy'],
    preparationTime: '15 minutes',
    calories: 520,
    texture: 'Crisp, crunchy, refreshing',
    temperature: 'cool',
    flavor: 'Fresh, clean, with umami depth',
    aromatherapy: 'Mint and cucumber for cooling'
  },
  {
    id: 'peaceful-poke-bowl',
    name: 'Peaceful Hawaiian Poke Bowl',
    description: 'Fresh, cooling bowl with omega-3 rich fish and calming ingredients.',
    targetEmotion: 'anger',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
    price: 32,
    priceCategory: 'moderate',
    keyNutrients: ['Omega-3 EPA/DHA', 'Magnesium', 'Vitamin B12'],
    nutritionalBenefits: [
      {
        nutrient: 'Omega-3 from Tuna',
        function: 'Anti-inflammatory',
        scientificBasis: 'EPA reduces pro-inflammatory cytokines elevated during anger states'
      }
    ],
    scientificRationale: 'Cool, fresh ingredients help reduce the physiological heat of anger.',
    setMeal: {
      starter: 'Seaweed Salad with Sesame',
      main: 'Ahi Tuna Poke Bowl with Brown Rice, Edamame & Avocado',
      dessert: 'Fresh Pineapple with Mint',
      drink: 'Coconut Water with Lime'
    },
    dietaryTags: ['high-protein', 'omega-3 rich', 'fresh'],
    allergens: ['fish', 'soy', 'sesame'],
    preparationTime: '20 minutes',
    calories: 580,
    texture: 'Fresh, tender, satisfying',
    temperature: 'cool',
    flavor: 'Clean, oceanic, refreshing',
    aromatherapy: 'Ocean-fresh with citrus notes'
  },
  {
    id: 'tranquil-veggie-wrap',
    name: 'Tranquil Mediterranean Wrap',
    description: 'Plant-based wrap with calming herbs and magnesium-rich vegetables.',
    targetEmotion: 'anger',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&h=600&fit=crop',
    price: 22,
    priceCategory: 'budget',
    keyNutrients: ['Magnesium', 'Fiber', 'Vitamin K', 'Folate'],
    nutritionalBenefits: [
      {
        nutrient: 'Magnesium from Leafy Greens',
        function: 'Muscle Relaxation',
        scientificBasis: 'Adequate magnesium reduces physical tension associated with anger'
      }
    ],
    scientificRationale: 'Light, cooling meal that doesn\'t trigger digestive stress during emotional arousal.',
    setMeal: {
      starter: 'Hummus with Cucumber Sticks',
      main: 'Whole Wheat Wrap with Falafel, Greens, Cucumber & Tahini',
      dessert: 'Fresh Melon Salad with Mint',
      drink: 'Mint Lemonade'
    },
    dietaryTags: ['vegan', 'plant-based', 'high-fiber'],
    allergens: ['gluten', 'sesame'],
    preparationTime: '15 minutes',
    calories: 480,
    texture: 'Crisp, fresh, light',
    temperature: 'cool',
    flavor: 'Herbaceous, tangy, refreshing',
    aromatherapy: 'Mint for cooling and calming'
  },

  // ANXIETY → CALM (3 options)
  {
    id: 'harbor-comfort-soup',
    name: 'Harbor Comfort Soup',
    description: 'Warm, nurturing soup designed to support the GABA system with zinc and probiotics.',
    targetEmotion: 'anxiety',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop',
    price: 26,
    priceCategory: 'moderate',
    keyNutrients: ['Zinc', 'Magnesium', 'Probiotics', 'L-theanine'],
    nutritionalBenefits: [
      {
        nutrient: 'Zinc from Cashews',
        function: 'GABA Synthesis',
        scientificBasis: 'Zinc is essential for GABA function; deficiency linked to anxiety disorders'
      }
    ],
    scientificRationale: 'Warm, smooth textures trigger safety responses while supporting neurotransmitter function.',
    setMeal: {
      starter: 'Warm Bone Broth with Turmeric',
      main: 'Creamy Cauliflower-Potato Soup with Greek Yogurt & Cashews',
      dessert: 'Lavender Honey Panna Cotta',
      drink: 'Sencha Green Tea with Chamomile'
    },
    dietaryTags: ['probiotic', 'high-zinc', 'comfort-food'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '30 minutes',
    calories: 480,
    texture: 'Smooth, creamy, comforting',
    temperature: 'warm',
    flavor: 'Mild, creamy, soothing',
    aromatherapy: 'Lavender for natural relaxation'
  },
  {
    id: 'calm-oatmeal-bowl',
    name: 'Calming Oatmeal Bowl',
    description: 'Slow-release carbohydrates with anxiety-reducing nutrients for sustained calm.',
    targetEmotion: 'anxiety',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=800&h=600&fit=crop',
    price: 18,
    priceCategory: 'budget',
    keyNutrients: ['Complex Carbs', 'Magnesium', 'Tryptophan', 'B-Vitamins'],
    nutritionalBenefits: [
      {
        nutrient: 'Oat Beta-Glucan',
        function: 'Blood Sugar Stabilization',
        scientificBasis: 'Stable blood sugar prevents anxiety-inducing glucose crashes'
      }
    ],
    scientificRationale: 'Slow-digesting oats provide steady energy without triggering anxiety spikes.',
    setMeal: {
      starter: 'Warm Almond Milk with Cinnamon',
      main: 'Steel-Cut Oatmeal with Blueberries, Walnuts & Honey',
      dessert: 'Banana with Almond Butter',
      drink: 'Chamomile Tea with Lavender'
    },
    dietaryTags: ['whole-grain', 'high-fiber', 'plant-based'],
    allergens: ['tree nuts', 'gluten'],
    preparationTime: '20 minutes',
    calories: 420,
    texture: 'Creamy, hearty, satisfying',
    temperature: 'warm',
    flavor: 'Naturally sweet, comforting',
    aromatherapy: 'Cinnamon and vanilla for warmth'
  },
  {
    id: 'grounding-chicken-rice',
    name: 'Grounding Chicken & Rice',
    description: 'Simple, easily digestible meal that won\'t overwhelm an anxious digestive system.',
    targetEmotion: 'anxiety',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=800&h=600&fit=crop',
    price: 24,
    priceCategory: 'moderate',
    keyNutrients: ['Tryptophan', 'B-Vitamins', 'Zinc', 'Selenium'],
    nutritionalBenefits: [
      {
        nutrient: 'Tryptophan from Chicken',
        function: 'Serotonin Production',
        scientificBasis: 'Adequate tryptophan supports serotonin synthesis for anxiety relief'
      }
    ],
    scientificRationale: 'Bland, familiar foods reduce digestive stress during anxiety episodes.',
    setMeal: {
      starter: 'Clear Chicken Broth with Ginger',
      main: 'Poached Chicken Breast with Jasmine Rice & Steamed Vegetables',
      dessert: 'Warm Rice Pudding with Cinnamon',
      drink: 'Lemon Balm Tea'
    },
    dietaryTags: ['easily-digestible', 'bland', 'high-protein'],
    allergens: ['dairy'],
    preparationTime: '25 minutes',
    calories: 520,
    texture: 'Soft, tender, gentle',
    temperature: 'warm',
    flavor: 'Mild, comforting, familiar',
    aromatherapy: 'Ginger for grounding'
  },

  // FATIGUE → ENERGIZE (3 options)
  {
    id: 'focus-power-salad',
    name: 'Focus Power Lentil Salad',
    description: 'Iron-rich meal designed to combat fatigue and enhance mental clarity.',
    targetEmotion: 'fatigue',
    moodGoal: 'energize',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop',
    price: 29,
    priceCategory: 'moderate',
    keyNutrients: ['Iron', 'B-Vitamins', 'Vitamin C', 'Omega-3 ALA'],
    nutritionalBenefits: [
      {
        nutrient: 'Iron + Vitamin C',
        function: 'Oxygen Transport',
        scientificBasis: 'Vitamin C increases iron absorption by up to 300%'
      }
    ],
    scientificRationale: 'Targets poor oxygen delivery and inefficient cellular energy production.',
    setMeal: {
      starter: 'Beet & Arugula Salad with Lemon',
      main: 'Puy Lentil Salad with Walnuts, Cherry Tomatoes & Feta',
      dessert: 'Dark Chocolate-Espresso Truffle',
      drink: 'Matcha Green Tea Latte'
    },
    dietaryTags: ['high-iron', 'energy-boosting', 'brain-food'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '20 minutes',
    calories: 620,
    texture: 'Varied textures with crunch',
    temperature: 'room temperature',
    flavor: 'Earthy, nutty, bright',
    aromatherapy: 'Herbs and lemon for clarity'
  },
  {
    id: 'energizer-smoothie-bowl',
    name: 'Energizer Açaí Bowl',
    description: 'Antioxidant-packed bowl with natural energy boosters and brain-supporting fats.',
    targetEmotion: 'fatigue',
    moodGoal: 'energize',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop',
    price: 22,
    priceCategory: 'moderate',
    keyNutrients: ['Antioxidants', 'Omega-3', 'Natural Sugars', 'Fiber'],
    nutritionalBenefits: [
      {
        nutrient: 'Açaí Antioxidants',
        function: 'Cellular Energy',
        scientificBasis: 'Antioxidants protect mitochondria for efficient ATP production'
      }
    ],
    scientificRationale: 'Quick-absorbing nutrients provide immediate energy while supporting sustained function.',
    setMeal: {
      starter: 'Fresh Orange Juice',
      main: 'Açaí Bowl with Granola, Banana, Berries & Almond Butter',
      dessert: 'Energy Balls with Dates & Cacao',
      drink: 'Green Smoothie with Spinach & Mango'
    },
    dietaryTags: ['antioxidant-rich', 'plant-based', 'quick-energy'],
    allergens: ['tree nuts', 'gluten'],
    preparationTime: '10 minutes',
    calories: 540,
    texture: 'Smooth, crunchy toppings',
    temperature: 'cool',
    flavor: 'Sweet, fruity, refreshing',
    aromatherapy: 'Fresh fruits for invigoration'
  },
  {
    id: 'vitality-steak-plate',
    name: 'Vitality Steak & Quinoa Plate',
    description: 'High-protein, iron-rich meal for maximum energy restoration.',
    targetEmotion: 'fatigue',
    moodGoal: 'energize',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&h=600&fit=crop',
    price: 42,
    priceCategory: 'premium',
    keyNutrients: ['Heme Iron', 'B12', 'CoQ10', 'Creatine', 'Zinc'],
    nutritionalBenefits: [
      {
        nutrient: 'Heme Iron from Beef',
        function: 'Rapid Energy Restoration',
        scientificBasis: 'Heme iron is 3x more bioavailable than plant iron for faster correction of deficiency'
      }
    ],
    scientificRationale: 'Animal protein provides complete amino acids and highly bioavailable nutrients for energy.',
    setMeal: {
      starter: 'Spinach Salad with Strawberries',
      main: 'Grass-Fed Sirloin with Quinoa & Roasted Asparagus',
      dessert: 'Dark Chocolate Mousse',
      drink: 'Yerba Mate Tea'
    },
    dietaryTags: ['high-protein', 'high-iron', 'energy-dense'],
    allergens: ['dairy'],
    preparationTime: '30 minutes',
    calories: 720,
    texture: 'Tender, satisfying, substantial',
    temperature: 'warm',
    flavor: 'Rich, savory, robust',
    aromatherapy: 'Rosemary for mental alertness'
  },

  // STRESS → BALANCE (3 options)
  {
    id: 'adaptogen-bowl',
    name: 'Adaptogen Recovery Bowl',
    description: 'Stress-fighting bowl with adaptogenic herbs and adrenal-supporting nutrients.',
    targetEmotion: 'stress',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&h=600&fit=crop',
    price: 38,
    priceCategory: 'premium',
    keyNutrients: ['Adaptogens', 'Magnesium', 'Vitamin D', 'Antioxidants'],
    nutritionalBenefits: [
      {
        nutrient: 'Ashwagandha',
        function: 'Cortisol Regulation',
        scientificBasis: 'Adaptogens normalize HPA axis function and reduce chronic cortisol elevation'
      }
    ],
    scientificRationale: 'Provides targeted support for adrenal recovery and nervous system balance.',
    setMeal: {
      starter: 'Adaptogen Elixir Shot',
      main: 'Quinoa Bowl with Roasted Vegetables, Pumpkin Seeds & Avocado',
      dessert: 'Blueberry-Lavender Chia Pudding',
      drink: 'Holy Basil & Lemon Balm Tea'
    },
    dietaryTags: ['adaptogenic', 'stress-fighting', 'plant-based'],
    allergens: ['sesame', 'soy'],
    preparationTime: '25 minutes',
    calories: 680,
    texture: 'Varied, creamy and crunchy',
    temperature: 'warm',
    flavor: 'Earthy, nutty, herbal',
    aromatherapy: 'Lavender for stress relief'
  },
  {
    id: 'balance-buddha-bowl',
    name: 'Balance Buddha Bowl',
    description: 'Perfectly balanced macronutrients to restore equilibrium during stress.',
    targetEmotion: 'stress',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    price: 28,
    priceCategory: 'moderate',
    keyNutrients: ['Complete Protein', 'Complex Carbs', 'Healthy Fats', 'Fiber'],
    nutritionalBenefits: [
      {
        nutrient: 'Balanced Macros',
        function: 'Hormonal Balance',
        scientificBasis: 'Optimal ratios support stable cortisol and insulin levels'
      }
    ],
    scientificRationale: 'Prevents blood sugar swings that amplify stress response.',
    setMeal: {
      starter: 'Miso Soup with Tofu',
      main: 'Brown Rice Bowl with Chickpeas, Tahini, Roasted Veggies & Greens',
      dessert: 'Coconut Yogurt with Berries',
      drink: 'Tulsi Tea with Honey'
    },
    dietaryTags: ['vegan', 'balanced', 'whole-foods'],
    allergens: ['sesame', 'soy'],
    preparationTime: '25 minutes',
    calories: 590,
    texture: 'Varied, satisfying',
    temperature: 'warm',
    flavor: 'Balanced, wholesome',
    aromatherapy: 'Earthy herbs for grounding'
  },
  {
    id: 'restore-salmon-bowl',
    name: 'Restore Omega-3 Salmon Bowl',
    description: 'Anti-inflammatory omega-3s to combat stress-induced inflammation.',
    targetEmotion: 'stress',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop',
    price: 36,
    priceCategory: 'premium',
    keyNutrients: ['Omega-3 EPA/DHA', 'B-Vitamins', 'Selenium', 'Vitamin D'],
    nutritionalBenefits: [
      {
        nutrient: 'Omega-3 from Salmon',
        function: 'Stress Response Modulation',
        scientificBasis: 'EPA/DHA reduce inflammatory markers elevated by chronic stress'
      }
    ],
    scientificRationale: 'Addresses the inflammatory cascade triggered by prolonged stress.',
    setMeal: {
      starter: 'Seaweed Salad',
      main: 'Grilled Salmon with Sweet Potato, Broccoli & Quinoa',
      dessert: 'Chia Seed Pudding with Mango',
      drink: 'Rooibos Tea with Lemon'
    },
    dietaryTags: ['omega-3 rich', 'anti-inflammatory', 'high-protein'],
    allergens: ['fish'],
    preparationTime: '30 minutes',
    calories: 640,
    texture: 'Tender, flaky, satisfying',
    temperature: 'warm',
    flavor: 'Clean, savory, nourishing',
    aromatherapy: 'Citrus for uplift'
  },

  // HAPPINESS → MAINTAIN (3 options)
  {
    id: 'equilibrium-plate',
    name: 'Equilibrium Harmony Plate',
    description: 'Perfectly balanced meal to maintain stable mood and energy levels.',
    targetEmotion: 'happiness',
    moodGoal: 'maintain',
    image: '/images/BalancedMeal.jpg',
    price: 32,
    priceCategory: 'moderate',
    keyNutrients: ['Lean Protein', 'Complex Carbs', 'Fiber', 'Vitamin K'],
    nutritionalBenefits: [
      {
        nutrient: 'Balanced Macronutrients',
        function: 'Blood Sugar Stabilization',
        scientificBasis: 'Optimal ratios prevent glucose spikes and crashes'
      }
    ],
    scientificRationale: 'Prevents dopamine crash that follows high-excitement states.',
    setMeal: {
      starter: 'Microgreen Salad with Lemon-Herb Vinaigrette',
      main: 'Grilled Chicken Breast with Steamed Broccoli & Quinoa',
      dessert: 'Greek Yogurt Parfait with Berries',
      drink: 'Cucumber-Mint Infused Water'
    },
    dietaryTags: ['high-protein', 'balanced', 'whole-foods'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '20 minutes',
    calories: 580,
    texture: 'Clean, satisfying, varied',
    temperature: 'warm',
    flavor: 'Clean, herbaceous, subtle',
    aromatherapy: 'Fresh herbs for clarity'
  },
  {
    id: 'sustain-grain-bowl',
    name: 'Sustain Ancient Grain Bowl',
    description: 'Nutrient-dense bowl to maintain positive mood without energy crashes.',
    targetEmotion: 'happiness',
    moodGoal: 'maintain',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    price: 26,
    priceCategory: 'moderate',
    keyNutrients: ['Complex Carbs', 'Protein', 'Fiber', 'Magnesium'],
    nutritionalBenefits: [
      {
        nutrient: 'Ancient Grains',
        function: 'Sustained Energy',
        scientificBasis: 'Low glycemic index prevents mood-disrupting blood sugar swings'
      }
    ],
    scientificRationale: 'Maintains steady neurotransmitter production without overstimulation.',
    setMeal: {
      starter: 'Lentil Soup',
      main: 'Farro Bowl with Roasted Chickpeas, Kale & Tahini Dressing',
      dessert: 'Fresh Fruit Salad',
      drink: 'Herbal Tea Blend'
    },
    dietaryTags: ['vegan', 'whole-grain', 'high-fiber'],
    allergens: ['gluten', 'sesame'],
    preparationTime: '25 minutes',
    calories: 560,
    texture: 'Hearty, chewy, satisfying',
    temperature: 'warm',
    flavor: 'Nutty, earthy, wholesome',
    aromatherapy: 'Earthy grains for grounding'
  },
  {
    id: 'joy-mediterranean',
    name: 'Joy Mediterranean Platter',
    description: 'Mediterranean diet meal proven to support sustained positive mood.',
    targetEmotion: 'happiness',
    moodGoal: 'maintain',
    image: '/images/MediterraneanDiet.jpg',
    price: 34,
    priceCategory: 'moderate',
    keyNutrients: ['Omega-3', 'Polyphenols', 'Monounsaturated Fats', 'Fiber'],
    nutritionalBenefits: [
      {
        nutrient: 'Mediterranean Polyphenols',
        function: 'Mood Maintenance',
        scientificBasis: 'Mediterranean diet associated with 30% lower depression risk'
      }
    ],
    scientificRationale: 'Evidence-based dietary pattern for sustained mental health.',
    setMeal: {
      starter: 'Greek Salad with Olives & Feta',
      main: 'Grilled Fish with Roasted Vegetables & Whole Grain Pita',
      dessert: 'Fresh Figs with Honey & Walnuts',
      drink: 'Herbal Tea with Lemon'
    },
    dietaryTags: ['mediterranean', 'omega-3 rich', 'heart-healthy'],
    allergens: ['fish', 'dairy', 'gluten', 'tree nuts'],
    preparationTime: '30 minutes',
    calories: 620,
    texture: 'Varied, Mediterranean textures',
    temperature: 'warm',
    flavor: 'Bright, herbaceous, satisfying',
    aromatherapy: 'Mediterranean herbs for joy'
  },

  // OVERWHELM → CLARITY (3 options)
  {
    id: 'clarity-mediterranean-plate',
    name: 'Mediterranean Clarity Plate',
    description: 'Brain-optimizing meal rich in omega-3s and nootropic compounds.',
    targetEmotion: 'overwhelm',
    moodGoal: 'clarity',
    image: '/images/MediterraneanDiet.jpg',
    price: 42,
    priceCategory: 'premium',
    keyNutrients: ['Omega-3 DHA/EPA', 'Polyphenols', 'Choline', 'Vitamin E'],
    nutritionalBenefits: [
      {
        nutrient: 'DHA from Sardines',
        function: 'Cognitive Enhancement',
        scientificBasis: 'DHA comprises 40% of brain fatty acids, essential for neuroplasticity'
      }
    ],
    scientificRationale: 'Provides optimal brain nutrition for clarity and focus.',
    setMeal: {
      starter: 'Olive Tapenade with Ancient Grain Crackers',
      main: 'Grilled Sardines with Quinoa Tabbouleh & Roasted Vegetables',
      dessert: 'Fig & Walnut Baklava Bites',
      drink: 'Rosemary-Infused Sparkling Water'
    },
    dietaryTags: ['mediterranean', 'brain-food', 'omega-3 rich'],
    allergens: ['fish', 'dairy', 'eggs', 'tree nuts', 'gluten'],
    preparationTime: '35 minutes',
    calories: 720,
    texture: 'Rich, varied, satisfying',
    temperature: 'warm',
    flavor: 'Complex Mediterranean herbs',
    aromatherapy: 'Rosemary for mental clarity'
  },
  {
    id: 'focus-brain-bowl',
    name: 'Focus Brain Bowl',
    description: 'Nootropic-rich bowl designed to cut through mental fog.',
    targetEmotion: 'overwhelm',
    moodGoal: 'clarity',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    price: 32,
    priceCategory: 'moderate',
    keyNutrients: ['Choline', 'Omega-3', 'B-Vitamins', 'Antioxidants'],
    nutritionalBenefits: [
      {
        nutrient: 'Choline from Eggs',
        function: 'Acetylcholine Production',
        scientificBasis: 'Choline is precursor to acetylcholine, primary neurotransmitter for memory'
      }
    ],
    scientificRationale: 'Supports neurotransmitters essential for clear thinking and decision-making.',
    setMeal: {
      starter: 'Green Tea',
      main: 'Poached Eggs over Spinach, Avocado & Whole Grain Toast',
      dessert: 'Blueberry-Walnut Mix',
      drink: 'Ginkgo Biloba Tea'
    },
    dietaryTags: ['brain-food', 'high-protein', 'cognitive-enhancing'],
    allergens: ['eggs', 'gluten', 'tree nuts'],
    preparationTime: '15 minutes',
    calories: 520,
    texture: 'Varied, satisfying',
    temperature: 'warm',
    flavor: 'Clean, nourishing',
    aromatherapy: 'Green tea for alertness'
  },
  {
    id: 'mental-clarity-smoothie',
    name: 'Mental Clarity Smoothie Bowl',
    description: 'Quick-absorbing brain nutrients for immediate cognitive support.',
    targetEmotion: 'overwhelm',
    moodGoal: 'clarity',
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&h=600&fit=crop',
    price: 24,
    priceCategory: 'moderate',
    keyNutrients: ['Omega-3 ALA', 'Antioxidants', 'B-Vitamins', 'Magnesium'],
    nutritionalBenefits: [
      {
        nutrient: 'Blueberry Anthocyanins',
        function: 'Cognitive Function',
        scientificBasis: 'Blueberries improve memory and delay cognitive decline'
      }
    ],
    scientificRationale: 'Easily digestible format allows rapid nutrient delivery to brain.',
    setMeal: {
      starter: 'Espresso Shot',
      main: 'Blueberry-Spinach Smoothie Bowl with Walnuts & Hemp Seeds',
      dessert: 'Dark Chocolate Square',
      drink: 'Matcha Latte'
    },
    dietaryTags: ['plant-based', 'antioxidant-rich', 'quick-prep'],
    allergens: ['tree nuts'],
    preparationTime: '10 minutes',
    calories: 480,
    texture: 'Smooth, creamy',
    temperature: 'cool',
    flavor: 'Berry-rich, refreshing',
    aromatherapy: 'Mint for mental freshness'
  },

  // LONELINESS → COMFORT (3 options)
  {
    id: 'hearth-sharing-feast',
    name: 'Hearth Sharing Feast',
    description: 'Communal-style meal designed to evoke feelings of connection and warmth.',
    targetEmotion: 'loneliness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&h=600&fit=crop',
    price: 45,
    priceCategory: 'luxury',
    keyNutrients: ['Tryptophan', 'Magnesium', 'Zinc', 'B-Vitamins'],
    nutritionalBenefits: [
      {
        nutrient: 'Tryptophan from Turkey',
        function: 'Oxytocin & Serotonin Boost',
        scientificBasis: 'Tryptophan supports both serotonin and oxytocin (bonding hormone) production'
      }
    ],
    scientificRationale: 'Provides nutrients that support social bonding while triggering positive food memories.',
    setMeal: {
      starter: 'Warm Butternut Squash Soup',
      main: 'Herb-Roasted Turkey with Garlic Mashed Potatoes & Root Vegetables',
      dessert: 'Warm Apple Crisp with Vanilla Ice Cream',
      drink: 'Spiced Golden Milk'
    },
    dietaryTags: ['comfort-food', 'warming', 'nostalgic'],
    allergens: ['dairy', 'gluten', 'tree nuts'],
    preparationTime: '45 minutes',
    calories: 850,
    texture: 'Rich, creamy, warming',
    temperature: 'warm',
    flavor: 'Nostalgic comfort with spices',
    aromatherapy: 'Cinnamon and vanilla for warmth'
  },
  {
    id: 'connection-pasta',
    name: 'Connection Comfort Pasta',
    description: 'Heartwarming Italian comfort food that evokes family and togetherness.',
    targetEmotion: 'loneliness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&h=600&fit=crop',
    price: 28,
    priceCategory: 'moderate',
    keyNutrients: ['Tryptophan', 'B-Vitamins', 'Lycopene', 'Calcium'],
    nutritionalBenefits: [
      {
        nutrient: 'Tomato Lycopene',
        function: 'Mood Support',
        scientificBasis: 'Lycopene associated with reduced depression symptoms'
      }
    ],
    scientificRationale: 'Familiar comfort food triggers positive social memories.',
    setMeal: {
      starter: 'Caprese Salad with Fresh Basil',
      main: 'Homemade Spaghetti Bolognese with Parmesan',
      dessert: 'Tiramisu',
      drink: 'Italian Hot Chocolate'
    },
    dietaryTags: ['comfort-food', 'italian', 'warming'],
    allergens: ['dairy', 'gluten', 'eggs'],
    preparationTime: '40 minutes',
    calories: 780,
    texture: 'Rich, hearty, satisfying',
    temperature: 'warm',
    flavor: 'Rich tomato, savory',
    aromatherapy: 'Basil and garlic for warmth'
  },
  {
    id: 'embrace-curry',
    name: 'Embrace Warming Curry',
    description: 'Aromatic curry that provides comfort through warming spices and rich flavors.',
    targetEmotion: 'loneliness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&h=600&fit=crop',
    price: 26,
    priceCategory: 'moderate',
    keyNutrients: ['Turmeric', 'Tryptophan', 'B-Vitamins', 'Zinc'],
    nutritionalBenefits: [
      {
        nutrient: 'Turmeric Curcumin',
        function: 'Mood Enhancement',
        scientificBasis: 'Curcumin increases BDNF and has antidepressant effects'
      }
    ],
    scientificRationale: 'Warming spices trigger comfort responses and support mood chemistry.',
    setMeal: {
      starter: 'Vegetable Samosas',
      main: 'Chicken Tikka Masala with Basmati Rice & Naan',
      dessert: 'Mango Lassi',
      drink: 'Masala Chai'
    },
    dietaryTags: ['warming', 'spiced', 'comfort-food'],
    allergens: ['dairy', 'gluten'],
    preparationTime: '35 minutes',
    calories: 720,
    texture: 'Creamy, rich, aromatic',
    temperature: 'warm',
    flavor: 'Spiced, complex, comforting',
    aromatherapy: 'Warming spices for emotional comfort'
  }
];

// Helper functions
export const getMealsByEmotion = (emotion: string): EnhancedMeal[] => {
  return expandedMealDatabase.filter(meal => meal.targetEmotion === emotion);
};

export const getMealsByMoodGoal = (moodGoal: string): EnhancedMeal[] => {
  return expandedMealDatabase.filter(meal => meal.moodGoal === moodGoal);
};

export const filterMealsByDiet = (meals: EnhancedMeal[], restrictions: string[]): EnhancedMeal[] => {
  return meals.filter(meal => 
    restrictions.every(restriction => meal.dietaryTags.includes(restriction))
  );
};

export const filterByAllergens = (meals: EnhancedMeal[], userAllergens: string[]): EnhancedMeal[] => {
  return meals.filter(meal => 
    !meal.allergens.some(allergen => userAllergens.includes(allergen))
  );
};

export const filterMealsByPrice = (meals: EnhancedMeal[], priceRange: string): EnhancedMeal[] => {
  return meals.filter(meal => meal.priceCategory === priceRange)
};