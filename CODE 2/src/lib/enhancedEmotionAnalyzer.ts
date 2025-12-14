import { EnhancedMeal, expandedMealDatabase, getMealsByMoodGoal, filterByAllergens } from '@/data/expandedMealDatabase';

export interface EmotionAnalysis {
  primaryEmotion: string;
  intensity: number;
  secondaryEmotions: string[];
  moodGoal: 'comfort' | 'balance' | 'calm' | 'energize' | 'clarity' | 'maintain';
  detailedScores?: Array<{
    emotion: string;
    percentage: number;
    indicators: string[];
  }>;
  analysisMethod?: string;
  confidence?: number;
}

export interface UserPreferences {
  dietaryRestrictions: string[];
  priceRange: 'budget' | 'moderate' | 'premium' | 'luxury';
  spiceLevel: 'mild' | 'medium' | 'spicy';
  sweetness: 'low' | 'medium' | 'high';
  allergies: string[];
  occasion?: string;
}

export class EnhancedEmotionAnalyzer {
  private static emotionKeywords = {
    sadness: [
      'sad', 'depressed', 'down', 'blue', 'melancholy', 'grief', 'sorrow', 
      'empty', 'hopeless', 'dejected', 'despondent', 'gloomy', 'miserable',
      'heartbroken', 'disappointed', 'lonely', 'isolated'
    ],
    happiness: [
      'happy', 'joyful', 'excited', 'elated', 'cheerful', 'glad', 'content',
      'thrilled', 'euphoric', 'delighted', 'overjoyed', 'ecstatic', 'blissful',
      'upbeat', 'optimistic', 'enthusiastic'
    ],
    anger: [
      'angry', 'mad', 'furious', 'irritated', 'frustrated', 'rage', 'livid',
      'annoyed', 'aggravated', 'outraged', 'indignant', 'hostile', 'resentful',
      'bitter', 'enraged', 'incensed'
    ],
    anxiety: [
      'anxious', 'worried', 'nervous', 'stressed', 'overwhelmed', 'panicked',
      'fearful', 'apprehensive', 'tense', 'restless', 'uneasy', 'agitated',
      'distressed', 'troubled', 'concerned', 'frantic'
    ],
    fatigue: [
      'tired', 'exhausted', 'drained', 'weary', 'sluggish', 'lethargic',
      'burned out', 'depleted', 'worn out', 'fatigued', 'sleepy', 'drowsy',
      'low energy', 'unmotivated', 'listless'
    ],
    stress: [
      'stressed', 'pressure', 'tension', 'strain', 'burden', 'overwhelmed',
      'swamped', 'overloaded', 'stretched', 'pressured', 'taxed', 'frazzled'
    ],
    overwhelm: [
      'overwhelmed', 'confused', 'scattered', 'unfocused', 'chaotic',
      'disorganized', 'cluttered mind', 'too much', 'can\'t think', 'foggy'
    ],
    loneliness: [
      'lonely', 'isolated', 'alone', 'disconnected', 'abandoned', 'solitary',
      'friendless', 'excluded', 'rejected', 'withdrawn', 'alienated'
    ]
  };

  static analyzeEmotion(userInput: string): EmotionAnalysis {
    const text = userInput.toLowerCase();
    const emotionScores: Record<string, number> = {};

    // Analyze text for emotion keywords
    for (const [emotion, keywords] of Object.entries(this.emotionKeywords)) {
      const matches = keywords.filter(keyword => text.includes(keyword));
      emotionScores[emotion] = matches.length;
    }

    // Find primary emotion
    const sortedEmotions = Object.entries(emotionScores)
      .sort(([,a], [,b]) => b - a)
      .filter(([,score]) => score > 0);

    const primaryEmotion = sortedEmotions.length > 0 ? sortedEmotions[0][0] : 'neutral';
    const intensity = Math.min(1, (sortedEmotions[0]?.[1] || 0.3) / 3);
    const secondaryEmotions = sortedEmotions.slice(1, 3).map(([emotion]) => emotion);

    // Determine mood goal based on primary emotion
    const moodGoal = this.determineMoodGoal(primaryEmotion, intensity);

    return {
      primaryEmotion,
      intensity,
      secondaryEmotions,
      moodGoal
    };
  }

  private static determineMoodGoal(emotion: string, intensity: number): EmotionAnalysis['moodGoal'] {
    const moodGoals = {
      sadness: 'comfort',
      anger: 'calm',
      anxiety: 'calm',
      stress: 'balance',
      overwhelm: 'clarity',
      fatigue: 'energize',
      loneliness: 'comfort',
      happiness: intensity > 0.8 ? 'balance' : 'maintain',
      excitement: 'balance',
      contentment: 'maintain',
      neutral: 'balance'
    };
    return moodGoals[emotion as keyof typeof moodGoals] || 'balance';
  }

  static recommendMeals(analysis: EmotionAnalysis, preferences: UserPreferences): EnhancedMeal[] {
    // Start with meals that match the mood goal
    let candidateMeals = getMealsByMoodGoal(analysis.moodGoal);

    // If no meals found for mood goal, try emotion-specific meals
    if (candidateMeals.length === 0) {
      candidateMeals = expandedMealDatabase.filter(meal => 
        meal.targetEmotion === analysis.primaryEmotion
      );
    }

    // If still no meals, use all meals
    if (candidateMeals.length === 0) {
      candidateMeals = [...expandedMealDatabase];
    }

    // Filter by allergies first (most important)
    if (preferences.allergies.length > 0) {
      candidateMeals = filterByAllergens(candidateMeals, preferences.allergies);
    }

    // Filter by dietary restrictions
    if (preferences.dietaryRestrictions.length > 0) {
      const filteredByDiet = candidateMeals.filter(meal => {
        return preferences.dietaryRestrictions.some(restriction => 
          meal.dietaryTags.includes(restriction)
        );
      });
      
      // Only apply dietary filter if we still have meals left
      if (filteredByDiet.length > 0) {
        candidateMeals = filteredByDiet;
      }
    }

    // Filter by price range
    const filteredByPrice = candidateMeals.filter(meal => 
      meal.priceCategory === preferences.priceRange || 
      this.isPriceRangeCompatible(meal.priceCategory, preferences.priceRange)
    );
    
    // Only apply price filter if we still have meals left
    if (filteredByPrice.length > 0) {
      candidateMeals = filteredByPrice;
    }

    // Score and sort meals based on relevance
    const scoredMeals = candidateMeals.map(meal => ({
      meal,
      score: this.scoreMeal(meal, analysis, preferences)
    }));

    scoredMeals.sort((a, b) => b.score - a.score);

    // Return top 3 recommendations (or all if less than 3)
    return scoredMeals.slice(0, 3).map(item => item.meal);
  }

  private static isPriceRangeCompatible(mealPrice: string, userPrice: string): boolean {
    const priceOrder = ['budget', 'moderate', 'premium', 'luxury'];
    const mealIndex = priceOrder.indexOf(mealPrice);
    const userIndex = priceOrder.indexOf(userPrice);
    
    // Allow meals within one price tier
    return Math.abs(mealIndex - userIndex) <= 1;
  }

  private static scoreMeal(meal: EnhancedMeal, analysis: EmotionAnalysis, preferences: UserPreferences): number {
    let score = 0;

    // Primary emotion match
    if (meal.targetEmotion === analysis.primaryEmotion) {
      score += 10;
    }

    // Mood goal match
    if (meal.moodGoal === analysis.moodGoal) {
      score += 8;
    }

    // Secondary emotion match
    if (analysis.secondaryEmotions.includes(meal.targetEmotion)) {
      score += 5;
    }

    // Price preference match
    if (meal.priceCategory === preferences.priceRange) {
      score += 3;
    }

    // Dietary restriction support
    const supportedRestrictions = preferences.dietaryRestrictions.filter(restriction =>
      meal.dietaryTags.includes(restriction)
    );
    score += supportedRestrictions.length * 2;

    // Penalty for allergens
    const allergenPenalty = preferences.allergies.filter(allergy =>
      meal.allergens.includes(allergy)
    ).length;
    score -= allergenPenalty * 100; // Heavy penalty to exclude allergen meals

    // Intensity-based adjustments
    if (analysis.intensity > 0.7) {
      // High intensity emotions need more targeted nutrition
      if (meal.keyNutrients.length >= 4) {
        score += 3;
      }
    }

    return score;
  }

  static getMoodDescription(analysis: EmotionAnalysis): string {
    const descriptions = {
      comfort: 'providing warmth, nourishment, and emotional support through scientifically-proven mood-boosting ingredients',
      balance: 'stabilizing your energy and emotions through perfectly balanced nutrition that prevents mood swings',
      calm: 'reducing stress and tension through anti-inflammatory nutrients and naturally relaxing compounds',
      energize: 'boosting your energy and mental clarity through targeted nutrients that support cellular energy production',
      clarity: 'enhancing cognitive function and mental focus through brain-optimizing nutrients',
      maintain: 'sustaining your positive state through balanced nutrition that prevents mood crashes'
    };

    return descriptions[analysis.moodGoal] || 'supporting your overall well-being through optimal nutrition';
  }

  static getNutritionalExplanation(meal: EnhancedMeal): string {
    const keyBenefits = meal.nutritionalBenefits.slice(0, 2);
    return keyBenefits.map(benefit => 
      `${benefit.nutrient} works by ${benefit.function.toLowerCase()} - ${benefit.scientificBasis.toLowerCase()}`
    ).join('. ') + '.';
  }
}