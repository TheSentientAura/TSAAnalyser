import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Clock, DollarSign, Heart, ChefHat, Utensils, Sparkles } from 'lucide-react';
import { Meal } from '@/data/mealDatabase';

interface MealRecommendationProps {
  meals: Meal[];
  onSelectMeal: (meal: Meal) => void;
}

export default function MealRecommendation({ meals, onSelectMeal }: MealRecommendationProps) {
  if (meals.length === 0) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="p-8 text-center">
          <Utensils className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">No meals found</h3>
          <p className="text-muted-foreground">
            Please adjust your preferences or try a different emotional input.
          </p>
        </CardContent>
      </Card>
    );
  }

  const getPriceIcon = (priceRange: string) => {
    const icons = {
      budget: '$',
      moderate: '$$',
      premium: '$$$',
      luxury: '$$$$'
    };
    return icons[priceRange as keyof typeof icons] || '$$';
  };

  const getMoodGoalColor = (moodGoal: string) => {
    const colors = {
      comfort: 'bg-orange-100 text-orange-800',
      calm: 'bg-blue-100 text-blue-800',
      balance: 'bg-green-100 text-green-800',
      neutral: 'bg-gray-100 text-gray-800',
      energize: 'bg-yellow-100 text-yellow-800'
    };
    return colors[moodGoal as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2 flex items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-purple-600" />
          Your Personalized Meal Recommendations
        </h2>
        <p className="text-muted-foreground">
          Crafted specifically for your emotional state and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {meals.map((meal, index) => (
          <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start mb-2">
                <Badge className={getMoodGoalColor(meal.moodGoal)}>
                  {meal.moodGoal}
                </Badge>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  {getPriceIcon(meal.priceRange)}
                </div>
              </div>
              <CardTitle className="text-xl leading-tight">{meal.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{meal.description}</p>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Target Emotions */}
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  Emotional Support
                </h4>
                <div className="flex flex-wrap gap-1">
                  {meal.targetEmotions.map(emotion => (
                    <Badge key={emotion} variant="outline" className="text-xs">
                      {emotion}
                    </Badge>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Key Ingredients */}
              <div>
                <h4 className="font-medium text-sm mb-2 flex items-center gap-1">
                  <ChefHat className="w-4 h-4" />
                  Key Ingredients
                </h4>
                <div className="text-sm text-muted-foreground">
                  {meal.ingredients.slice(0, 4).join(', ')}
                  {meal.ingredients.length > 4 && '...'}
                </div>
              </div>

              {/* Nutritional Benefits */}
              <div>
                <h4 className="font-medium text-sm mb-2">Nutritional Benefits</h4>
                <ul className="text-xs text-muted-foreground space-y-1">
                  {meal.nutritionalBenefits.slice(0, 2).map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-1">
                      <span className="text-green-600 mt-0.5">•</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preparation Time */}
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {meal.preparationTime} minutes
              </div>

              {/* Dietary Tags */}
              {meal.dietaryTags.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {meal.dietaryTags.slice(0, 3).map(tag => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}

              <Button 
                onClick={() => onSelectMeal(meal)}
                className="w-full mt-4"
                variant={index === 0 ? "default" : "outline"}
              >
                {index === 0 ? "Perfect Match!" : "Select This Meal"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="text-center text-sm text-muted-foreground mt-8 p-4 bg-gray-50 rounded-lg">
        <p>
          <strong>How it works:</strong> Our AI analyzes your emotional state and matches it with meals designed 
          to optimize your mood through nutritional psychiatry principles. Each recommendation is personalized 
          to guide you toward your optimal emotional state.
        </p>
      </div>
    </div>
  );
}