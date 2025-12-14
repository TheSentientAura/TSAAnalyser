import { mealDatabase, Meal } from '../data/mealDatabase';

export interface EmotionAnalysis {
  primaryEmotion: string;
  intensity: number;
  secondaryEmotions: string[];
  moodGoal: 'comfort' | 'calm' | 'balance' | 'neutral' | 'energize';
}

export interface UserPreferences {
  dietaryRestrictions: string[];
  priceRange: 'budget' | 'moderate' | 'premium' | 'luxury';
  spiceLevel: 'mild' | 'medium' | 'spicy';
  sweetness: 'low' | 'medium' | 'high';
  occasion?: string;
  allergies: string[];
}

interface FacialData {
  intensity?: number;
}

interface VoiceData {
  tone?: string;
}

export class EmotionAnalyzer {
  static analyzeEmotion(
    facialData: FacialData,
    voiceData: VoiceData,
    userInput: string
  ): EmotionAnalysis {
    // Simulated emotion analysis - in real implementation, this would use AI models
    const emotions = this.extractEmotionsFromInput(userInput);
    const primaryEmotion = emotions[0] || 'neutral';
    const intensity = this.calculateIntensity(userInput, facialData);
    
    return {
      primaryEmotion,
      intensity,
      secondaryEmotions: emotions.slice(1),
      moodGoal: this.determineMoodGoal(primaryEmotion, intensity)
    };
  }

  private static extractEmotionsFromInput(input: string): string[] {
    const emotionKeywords = {
      sad: ['sad', 'depressed', 'down', 'blue', 'melancholy', 'grief', 'sorrow'],
      angry: ['angry', 'mad', 'furious', 'irritated', 'frustrated', 'rage'],
      anxious: ['anxious', 'worried', 'nervous', 'stressed', 'overwhelmed', 'panic'],
      happy: ['happy', 'joyful', 'excited', 'elated', 'euphoric', 'cheerful'],
      fearful: ['scared', 'afraid', 'terrified', 'fearful', 'worried', 'insecure'],
      empty: ['empty', 'numb', 'void', 'disconnected', 'hollow', 'lost'],
      guilty: ['guilty', 'ashamed', 'regretful', 'sorry', 'remorseful'],
      love: ['love', 'romantic', 'passionate', 'affectionate', 'tender']
    };

    const detectedEmotions: string[] = [];
    const lowerInput = input.toLowerCase();

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      if (keywords.some(keyword => lowerInput.includes(keyword))) {
        detectedEmotions.push(emotion);
      }
    }

    return detectedEmotions.length > 0 ? detectedEmotions : ['neutral'];
  }

  private static calculateIntensity(input: string, facialData: FacialData): number {
    // Simulated intensity calculation
    const intensityWords = ['very', 'extremely', 'really', 'so', 'incredibly'];
    const lowerInput = input.toLowerCase();
    
    let intensity = 0.5; // Base intensity
    
    intensityWords.forEach(word => {
      if (lowerInput.includes(word)) {
        intensity += 0.2;
      }
    });

    // Simulate facial data influence
    if (facialData?.intensity) {
      intensity = (intensity + facialData.intensity) / 2;
    }

    return Math.min(intensity, 1);
  }

  private static determineMoodGoal(emotion: string, intensity: number): EmotionAnalysis['moodGoal'] {
    const moodGoals = {
      sad: 'comfort',
      angry: 'calm',
      anxious: 'calm',
      happy: intensity > 0.8 ? 'neutral' : 'balance',
      fearful: 'balance',
      empty: 'comfort',
      guilty: 'balance',
      love: 'balance',
      neutral: 'balance'
    };

    return moodGoals[emotion as keyof typeof moodGoals] || 'balance';
  }

  static recommendMeals(
    emotionAnalysis: EmotionAnalysis,
    preferences: UserPreferences
  ): Meal[] {
    let filteredMeals = mealDatabase.filter(meal => {
      // Filter by target emotions
      const emotionMatch = meal.targetEmotions.includes(emotionAnalysis.primaryEmotion) ||
                          emotionAnalysis.secondaryEmotions.some(emotion => 
                            meal.targetEmotions.includes(emotion));

      // Filter by mood goal
      const moodMatch = meal.moodGoal === emotionAnalysis.moodGoal;

      // Filter by price range
      const priceMatch = this.isPriceInRange(meal.priceRange, preferences.priceRange);

      // Filter by dietary restrictions
      const dietaryMatch = this.checkDietaryCompatibility(meal, preferences);

      return (emotionMatch || moodMatch) && priceMatch && dietaryMatch;
    });

    // If no exact matches, broaden the search
    if (filteredMeals.length === 0) {
      filteredMeals = mealDatabase.filter(meal => {
        const moodMatch = meal.moodGoal === emotionAnalysis.moodGoal;
        const priceMatch = this.isPriceInRange(meal.priceRange, preferences.priceRange);
        const dietaryMatch = this.checkDietaryCompatibility(meal, preferences);
        
        return moodMatch && priceMatch && dietaryMatch;
      });
    }

    // Sort by relevance
    return filteredMeals
      .sort((a, b) => this.calculateRelevanceScore(b, emotionAnalysis) - 
                     this.calculateRelevanceScore(a, emotionAnalysis))
      .slice(0, 3); // Return top 3 recommendations
  }

  private static isPriceInRange(mealPrice: string, userPrice: string): boolean {
    const priceOrder = ['budget', 'moderate', 'premium', 'luxury'];
    const mealIndex = priceOrder.indexOf(mealPrice);
    const userIndex = priceOrder.indexOf(userPrice);
    
    return mealIndex <= userIndex;
  }

  private static checkDietaryCompatibility(meal: Meal, preferences: UserPreferences): boolean {
    // Check if meal contains any restricted ingredients
    if (preferences.dietaryRestrictions.includes('vegetarian') && 
        !meal.dietaryTags.some(tag => ['vegetarian', 'vegan'].includes(tag))) {
      return false;
    }

    if (preferences.dietaryRestrictions.includes('vegan') && 
        !meal.dietaryTags.includes('vegan')) {
      return false;
    }

    // Check allergies (simplified)
    const allergyConflict = preferences.allergies.some(allergy =>
      meal.ingredients.some(ingredient => 
        ingredient.toLowerCase().includes(allergy.toLowerCase())
      )
    );

    return !allergyConflict;
  }

  private static calculateRelevanceScore(meal: Meal, analysis: EmotionAnalysis): number {
    let score = 0;

    // Primary emotion match
    if (meal.targetEmotions.includes(analysis.primaryEmotion)) {
      score += 10;
    }

    // Secondary emotion matches
    analysis.secondaryEmotions.forEach(emotion => {
      if (meal.targetEmotions.includes(emotion)) {
        score += 5;
      }
    });

    // Mood goal match
    if (meal.moodGoal === analysis.moodGoal) {
      score += 8;
    }

    return score;
  }
}