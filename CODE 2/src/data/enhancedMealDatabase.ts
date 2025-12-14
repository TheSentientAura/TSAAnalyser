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
  moodGoal: 'comfort' | 'balance' | 'calm' | 'energize';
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

export const enhancedMealDatabase: EnhancedMeal[] = [
  // 1. SADNESS → HAPPINESS/COMFORT
  {
    id: 'sunshine-comfort-bowl',
    name: 'Sunshine Comfort Bowl',
    description: 'A scientifically-crafted bowl designed to boost serotonin production through optimal tryptophan and complex carbohydrate pairing, featuring turmeric-infused quinoa, roasted sweet potatoes, and a perfectly soft-poached egg.',
    targetEmotion: 'sadness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=800&h=600&fit=crop',
    price: 28,
    priceCategory: 'moderate',
    
    keyNutrients: ['Tryptophan', 'Complex Carbohydrates', 'Omega-3 Fatty Acids', 'Magnesium', 'Vitamin B6'],
    nutritionalBenefits: [
      {
        nutrient: 'Tryptophan + Complex Carbs',
        function: 'Serotonin Production',
        scientificBasis: 'Carbohydrates trigger insulin release, clearing competing amino acids and allowing tryptophan to cross the blood-brain barrier for serotonin synthesis'
      },
      {
        nutrient: 'Turmeric (Curcumin)',
        function: 'Anti-inflammatory & Mood Enhancement',
        scientificBasis: 'Curcumin increases BDNF (brain-derived neurotrophic factor) and has been shown to be as effective as Prozac in some depression studies'
      },
      {
        nutrient: 'Omega-3 from Tahini',
        function: 'Brain Cell Membrane Health',
        scientificBasis: 'EPA and DHA maintain neuronal membrane fluidity, crucial for neurotransmitter function and mood regulation'
      }
    ],
    scientificRationale: 'This meal combines the most powerful serotonin-boosting nutrients with warm, comforting textures that trigger psychological associations with care and safety.',
    
    setMeal: {
      starter: 'Golden Bone Broth with Ginger & Miso - Rich in glycine for nervous system calming',
      main: 'Turmeric Quinoa Bowl with Sweet Potato, Black Beans, Soft-Poached Egg & Tahini-Lemon Dressing',
      dessert: '70% Dark Chocolate Avocado Mousse - Phenylethylamine for natural mood elevation',
      drink: 'Chamomile-Honey Tea with Lemon - L-theanine and natural sugars for gentle serotonin support'
    },
    
    dietaryTags: ['vegetarian', 'gluten-free', 'high-protein', 'anti-inflammatory'],
    allergens: ['eggs', 'sesame'],
    preparationTime: '25 minutes',
    calories: 650,
    texture: 'Creamy, soft, with gentle crunch from seeds',
    temperature: 'warm',
    flavor: 'Earthy, nutty, with bright citrus notes',
    aromatherapy: 'Turmeric and ginger create warming, grounding scents'
  },

  // 2. HAPPINESS → BALANCE/NEUTRAL
  {
    id: 'equilibrium-plate',
    name: 'Equilibrium Harmony Plate',
    description: 'A perfectly balanced meal designed to maintain stable mood and energy levels through optimal macronutrient ratios, featuring grilled organic chicken, fiber-rich vegetables, and ancient grains.',
    targetEmotion: 'excitement',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=800&h=600&fit=crop',
    price: 32,
    priceCategory: 'moderate',
    
    keyNutrients: ['Lean Protein', 'Complex Carbohydrates', 'Fiber', 'Vitamin K', 'Folate'],
    nutritionalBenefits: [
      {
        nutrient: 'Balanced Macronutrients (30% protein, 40% carbs, 30% fat)',
        function: 'Blood Sugar Stabilization',
        scientificBasis: 'Optimal ratios prevent glucose spikes and crashes, maintaining steady neurotransmitter production'
      },
      {
        nutrient: 'High Fiber from Broccoli & Quinoa',
        function: 'Sustained Energy Release',
        scientificBasis: 'Fiber slows digestion, preventing rapid glucose absorption and maintaining stable mood-regulating hormone levels'
      },
      {
        nutrient: 'B-Vitamins from Quinoa',
        function: 'Neurotransmitter Synthesis',
        scientificBasis: 'B6, B12, and folate are cofactors in dopamine and serotonin production pathways'
      }
    ],
    scientificRationale: 'This meal prevents the dopamine crash that follows high-excitement states by providing sustained, balanced nutrition without overstimulation.',
    
    setMeal: {
      starter: 'Microgreen Salad with Lemon-Herb Vinaigrette - Folate and antioxidants for brain health',
      main: 'Grilled Free-Range Chicken Breast with Steamed Broccoli & Quinoa Pilaf',
      dessert: 'Greek Yogurt Parfait with Berries & Almonds - Probiotics for gut-brain axis support',
      drink: 'Cucumber-Mint Infused Water - Hydration with natural cooling properties'
    },
    
    dietaryTags: ['high-protein', 'balanced', 'whole-foods', 'probiotic'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '20 minutes',
    calories: 580,
    texture: 'Clean, satisfying, with varied textures',
    temperature: 'warm',
    flavor: 'Clean, herbaceous, with subtle citrus',
    aromatherapy: 'Fresh herbs provide clarity and focus'
  },

  // 3. ANGER → CALM/GROUNDED
  {
    id: 'zen-garden-salad',
    name: 'Zen Garden Restoration Salad',
    description: 'A cooling, anti-inflammatory meal rich in magnesium and omega-3s, designed to reduce physiological arousal and promote inner calm through crunchy textures and cooling ingredients.',
    targetEmotion: 'anger',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop',
    price: 35,
    priceCategory: 'premium',
    
    keyNutrients: ['Magnesium', 'Omega-3 Fatty Acids', 'Potassium', 'Vitamin E', 'Anti-inflammatory Compounds'],
    nutritionalBenefits: [
      {
        nutrient: 'Magnesium from Spinach & Almonds',
        function: 'Nervous System Relaxation',
        scientificBasis: 'Magnesium acts as nature\'s calcium channel blocker, reducing muscle tension and nervous system excitability'
      },
      {
        nutrient: 'Omega-3 EPA/DHA from Wild Salmon',
        function: 'Anti-inflammatory Action',
        scientificBasis: 'EPA reduces pro-inflammatory cytokines (IL-6, TNF-α) that are elevated during anger and stress states'
      },
      {
        nutrient: 'Cooling Compounds from Cucumber',
        function: 'Temperature Regulation',
        scientificBasis: 'High water content and natural cooling compounds help reduce the "heat" sensation associated with anger'
      }
    ],
    scientificRationale: 'Anger creates a pro-inflammatory state with muscle tension. This meal provides targeted anti-inflammatory nutrients while the crunchy texture offers safe physical release.',
    
    setMeal: {
      starter: 'Chilled Cucumber-Mint Gazpacho - Cooling and hydrating with natural anti-inflammatory properties',
      main: 'Wild Salmon over Mixed Greens with Avocado, Almonds & Miso-Ginger Dressing',
      dessert: 'Frozen Coconut-Lime Sorbet with Fresh Mint - Cooling and naturally sweet',
      drink: 'Iced Green Tea with Lemon - L-theanine for calm alertness'
    },
    
    dietaryTags: ['anti-inflammatory', 'omega-3 rich', 'cooling', 'high-magnesium'],
    allergens: ['fish', 'tree nuts', 'soy'],
    preparationTime: '15 minutes',
    calories: 520,
    texture: 'Crisp, crunchy, with smooth contrasts',
    temperature: 'cool',
    flavor: 'Fresh, clean, with umami depth',
    aromatherapy: 'Mint and cucumber provide cooling, calming scents'
  },

  // 4. ANXIETY → CALM/SECURE
  {
    id: 'harbor-comfort-soup',
    name: 'Harbor Comfort Soup',
    description: 'A warm, nurturing soup designed to support the GABA system and provide deep comfort through familiar flavors, featuring creamy cauliflower, probiotics, and zinc-rich ingredients.',
    targetEmotion: 'anxiety',
    moodGoal: 'calm',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop',
    price: 26,
    priceCategory: 'moderate',
    
    keyNutrients: ['Zinc', 'Magnesium', 'Probiotics', 'L-theanine', 'Complex Carbohydrates'],
    nutritionalBenefits: [
      {
        nutrient: 'Zinc from Cashews & Greek Yogurt',
        function: 'Neurotransmitter Function',
        scientificBasis: 'Zinc is essential for GABA synthesis and function; deficiency is strongly linked to anxiety disorders'
      },
      {
        nutrient: 'Probiotics from Greek Yogurt',
        function: 'Gut-Brain Axis Support',
        scientificBasis: 'Beneficial bacteria produce GABA and influence the vagus nerve, directly affecting anxiety levels'
      },
      {
        nutrient: 'L-theanine from Green Tea',
        function: 'Relaxation Without Sedation',
        scientificBasis: 'L-theanine increases alpha brain waves and GABA production while reducing cortisol and adrenaline'
      }
    ],
    scientificRationale: 'Anxiety disrupts the GABA system and gut health. This meal provides targeted nutrients while warm, smooth textures trigger safety and comfort responses.',
    
    setMeal: {
      starter: 'Warm Bone Broth with Turmeric & Black Pepper - Glycine for nervous system support',
      main: 'Creamy Cauliflower-Potato Soup with Greek Yogurt Swirl & Toasted Cashews',
      dessert: 'Lavender Honey Panna Cotta - Natural relaxation compounds',
      drink: 'Sencha Green Tea with Chamomile - L-theanine and apigenin for anxiety relief'
    },
    
    dietaryTags: ['probiotic', 'high-zinc', 'comfort-food', 'easily-digestible'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '30 minutes',
    calories: 480,
    texture: 'Smooth, creamy, comforting',
    temperature: 'warm',
    flavor: 'Mild, creamy, with subtle herb notes',
    aromatherapy: 'Lavender and chamomile for natural relaxation'
  },

  // 5. FATIGUE → ENERGIZED/FOCUSED
  {
    id: 'focus-power-salad',
    name: 'Focus Power Lentil Salad',
    description: 'An energizing meal rich in iron, B-vitamins, and brain-boosting nutrients, designed to combat fatigue and enhance mental clarity through sustained energy release.',
    targetEmotion: 'fatigue',
    moodGoal: 'energize',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&h=600&fit=crop',
    price: 29,
    priceCategory: 'moderate',
    
    keyNutrients: ['Iron', 'B-Vitamins', 'Vitamin C', 'Omega-3 ALA', 'CoQ10'],
    nutritionalBenefits: [
      {
        nutrient: 'Iron from Lentils + Vitamin C from Tomatoes',
        function: 'Oxygen Transport Enhancement',
        scientificBasis: 'Iron carries oxygen to brain cells; Vitamin C increases iron absorption by up to 300%'
      },
      {
        nutrient: 'B-Vitamins from Lentils & Nutritional Yeast',
        function: 'Cellular Energy Production',
        scientificBasis: 'B1, B2, B3, B6, B12 are cofactors in the Krebs cycle, converting food into cellular ATP energy'
      },
      {
        nutrient: 'Omega-3 ALA from Walnuts',
        function: 'Brain Blood Flow Enhancement',
        scientificBasis: 'ALA improves cerebral blood flow and supports mitochondrial function in brain cells'
      }
    ],
    scientificRationale: 'Fatigue often stems from poor oxygen delivery and inefficient cellular energy production. This meal provides targeted nutrients for both while avoiding energy crashes.',
    
    setMeal: {
      starter: 'Beet & Arugula Salad with Lemon - Nitrates for improved blood flow and oxygen delivery',
      main: 'Puy Lentil Salad with Walnuts, Cherry Tomatoes, Red Onion & Feta with Herb Vinaigrette',
      dessert: 'Dark Chocolate-Espresso Truffle with Sea Salt - Natural caffeine and theobromine for sustained alertness',
      drink: 'Matcha Green Tea Latte with Almond Milk - L-theanine balanced caffeine for calm focus'
    },
    
    dietaryTags: ['high-iron', 'energy-boosting', 'brain-food', 'high-protein'],
    allergens: ['dairy', 'tree nuts'],
    preparationTime: '20 minutes',
    calories: 620,
    texture: 'Varied textures with satisfying crunch',
    temperature: 'room temperature',
    flavor: 'Earthy, nutty, with bright acidic notes',
    aromatherapy: 'Herbs and lemon for mental clarity'
  },

  // 6. STRESS → BALANCE
  {
    id: 'adaptogen-bowl',
    name: 'Adaptogen Recovery Bowl',
    description: 'A stress-fighting bowl featuring adaptogenic herbs, magnesium-rich ingredients, and ashwagandha-infused elements designed to restore balance to overworked adrenal systems.',
    targetEmotion: 'stress',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=800&h=600&fit=crop',
    price: 38,
    priceCategory: 'premium',
    
    keyNutrients: ['Adaptogens', 'Magnesium', 'Vitamin D', 'Antioxidants', 'Healthy Fats'],
    nutritionalBenefits: [
      {
        nutrient: 'Ashwagandha & Rhodiola',
        function: 'Cortisol Regulation',
        scientificBasis: 'Adaptogenic herbs help normalize HPA axis function and reduce chronic cortisol elevation'
      },
      {
        nutrient: 'Magnesium from Pumpkin Seeds & Spinach',
        function: 'Stress Response Modulation',
        scientificBasis: 'Magnesium deficiency amplifies stress response; adequate levels support calm nervous system function'
      },
      {
        nutrient: 'Antioxidants from Blueberries',
        function: 'Oxidative Stress Protection',
        scientificBasis: 'Chronic stress increases free radicals; antioxidants protect brain cells from oxidative damage'
      }
    ],
    scientificRationale: 'Chronic stress depletes key nutrients and dysregulates stress hormones. This meal provides targeted support for adrenal recovery and nervous system balance.',
    
    setMeal: {
      starter: 'Adaptogen Elixir Shot - Concentrated ashwagandha, rhodiola, and ginseng for immediate stress support',
      main: 'Quinoa Bowl with Roasted Vegetables, Pumpkin Seeds, Avocado & Tahini-Miso Dressing',
      dessert: 'Blueberry-Lavender Chia Pudding - Antioxidants and omega-3s for brain protection',
      drink: 'Holy Basil & Lemon Balm Tea - Adaptogenic herbs for nervous system restoration'
    },
    
    dietaryTags: ['adaptogenic', 'stress-fighting', 'antioxidant-rich', 'plant-based'],
    allergens: ['sesame', 'soy'],
    preparationTime: '25 minutes',
    calories: 680,
    texture: 'Varied, with creamy and crunchy elements',
    temperature: 'warm',
    flavor: 'Earthy, nutty, with herbal complexity',
    aromatherapy: 'Lavender and holy basil for stress relief'
  },

  // 7. OVERWHELM → CLARITY
  {
    id: 'clarity-mediterranean-plate',
    name: 'Mediterranean Clarity Plate',
    description: 'A brain-optimizing Mediterranean meal rich in omega-3s, antioxidants, and nootropic compounds designed to cut through mental fog and enhance cognitive function.',
    targetEmotion: 'overwhelm',
    moodGoal: 'balance',
    image: 'https://images.unsplash.com/photo-1559847844-d721426d6edc?w=800&h=600&fit=crop',
    price: 42,
    priceCategory: 'premium',
    
    keyNutrients: ['Omega-3 DHA/EPA', 'Polyphenols', 'Choline', 'Vitamin E', 'Monounsaturated Fats'],
    nutritionalBenefits: [
      {
        nutrient: 'DHA from Wild Sardines',
        function: 'Cognitive Enhancement',
        scientificBasis: 'DHA comprises 40% of brain fatty acids and is essential for neuroplasticity and memory formation'
      },
      {
        nutrient: 'Polyphenols from Olive Oil & Olives',
        function: 'Neuroprotection',
        scientificBasis: 'Mediterranean polyphenols cross the blood-brain barrier and protect against neuroinflammation'
      },
      {
        nutrient: 'Choline from Eggs',
        function: 'Neurotransmitter Production',
        scientificBasis: 'Choline is the precursor to acetylcholine, the primary neurotransmitter for learning and memory'
      }
    ],
    scientificRationale: 'Mental overwhelm impairs cognitive function and decision-making. This Mediterranean-style meal provides optimal brain nutrition for clarity and focus.',
    
    setMeal: {
      starter: 'Olive Tapenade with Ancient Grain Crackers - Healthy fats and antioxidants for brain priming',
      main: 'Grilled Sardines with Quinoa Tabbouleh, Roasted Vegetables & Tzatziki',
      dessert: 'Fig & Walnut Baklava Bites - Natural sugars and omega-3s for sustained brain energy',
      drink: 'Rosemary-Infused Sparkling Water with Lemon - Rosemary compounds enhance memory and focus'
    },
    
    dietaryTags: ['mediterranean', 'brain-food', 'omega-3 rich', 'cognitive-enhancing'],
    allergens: ['fish', 'dairy', 'eggs', 'tree nuts', 'gluten'],
    preparationTime: '35 minutes',
    calories: 720,
    texture: 'Rich, varied, with satisfying contrasts',
    temperature: 'warm',
    flavor: 'Complex Mediterranean herbs and healthy fats',
    aromatherapy: 'Rosemary and herbs for mental clarity'
  },

  // 8. LONELINESS → CONNECTION/WARMTH
  {
    id: 'hearth-sharing-feast',
    name: 'Hearth Sharing Feast',
    description: 'A communal-style meal designed to evoke feelings of connection and warmth, featuring comfort foods rich in oxytocin-promoting nutrients and nostalgic flavors.',
    targetEmotion: 'loneliness',
    moodGoal: 'comfort',
    image: 'https://images.unsplash.com/photo-1574484284002-952d92456975?w=800&h=600&fit=crop',
    price: 45,
    priceCategory: 'luxury',
    
    keyNutrients: ['Tryptophan', 'Magnesium', 'Zinc', 'B-Vitamins', 'Warming Spices'],
    nutritionalBenefits: [
      {
        nutrient: 'Tryptophan from Turkey & Dairy',
        function: 'Oxytocin & Serotonin Boost',
        scientificBasis: 'Tryptophan supports both serotonin (mood) and oxytocin (bonding hormone) production'
      },
      {
        nutrient: 'Warming Spices (Cinnamon, Nutmeg)',
        function: 'Comfort Response Activation',
        scientificBasis: 'Warming spices trigger nostalgic memories and activate the parasympathetic nervous system'
      },
      {
        nutrient: 'Magnesium from Dark Leafy Greens',
        function: 'Emotional Regulation',
        scientificBasis: 'Magnesium deficiency is linked to increased feelings of isolation and social anxiety'
      }
    ],
    scientificRationale: 'Loneliness affects both mood chemistry and stress hormones. This meal provides nutrients that support social bonding while triggering positive food memories.',
    
    setMeal: {
      starter: 'Warm Butternut Squash Soup with Coconut Cream - Comforting and rich in beta-carotene',
      main: 'Herb-Roasted Turkey Breast with Garlic Mashed Potatoes & Roasted Root Vegetables',
      dessert: 'Warm Apple Crisp with Vanilla Bean Ice Cream - Nostalgic comfort with natural mood boosters',
      drink: 'Spiced Golden Milk with Turmeric & Honey - Anti-inflammatory warmth with natural sweetness'
    },
    
    dietaryTags: ['comfort-food', 'warming', 'nostalgic', 'high-tryptophan'],
    allergens: ['dairy', 'gluten', 'tree nuts'],
    preparationTime: '45 minutes',
    calories: 850,
    texture: 'Rich, creamy, with warming spices',
    temperature: 'warm',
    flavor: 'Nostalgic comfort with warming spice complexity',
    aromatherapy: 'Cinnamon and vanilla for emotional warmth'
  }
];

// Helper function to get meals by emotion
export const getMealsByEmotion = (emotion: string): EnhancedMeal[] => {
  return enhancedMealDatabase.filter(meal => meal.targetEmotion === emotion);
};

// Helper function to get meals by mood goal
export const getMealsByMoodGoal = (moodGoal: string): EnhancedMeal[] => {
  return enhancedMealDatabase.filter(meal => meal.moodGoal === moodGoal);
};

// Helper function to filter by dietary restrictions
export const filterMealsByDiet = (meals: EnhancedMeal[], restrictions: string[]): EnhancedMeal[] => {
  return meals.filter(meal => 
    restrictions.every(restriction => meal.dietaryTags.includes(restriction))
  );
};

// Helper function to filter by price range
export const filterMealsByPrice = (meals: EnhancedMeal[], priceRange: string): EnhancedMeal[] => {
  return meals.filter(meal => meal.priceCategory === priceRange);
};