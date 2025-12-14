import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { EnhancedMeal } from '@/data/expandedMealDatabase';
import { EnhancedEmotionAnalyzer } from '@/lib/enhancedEmotionAnalyzer';
import { 
  Utensils, Clock, DollarSign, Thermometer, Heart, 
  Brain, Leaf, AlertTriangle, ChefHat, Sparkles,
  Coffee, Cookie, Soup
} from 'lucide-react';

interface EnhancedMealRecommendationProps {
  meals: EnhancedMeal[];
  onSelectMeal: (meal: EnhancedMeal, isSetMeal: boolean) => void;
}

export default function EnhancedMealRecommendation({ meals, onSelectMeal }: EnhancedMealRecommendationProps) {
  const [selectedMeal, setSelectedMeal] = useState<EnhancedMeal | null>(null);
  const [isSetMeal, setIsSetMeal] = useState(true);

  const handleSelectMeal = (meal: EnhancedMeal) => {
    setSelectedMeal(meal);
    onSelectMeal(meal, isSetMeal);
  };

  const calculateAlaCartePrice = (meal: EnhancedMeal) => {
    // Main course is 70% of set meal price
    return (meal.price * 0.7).toFixed(2);
  };

  const getCurrentPrice = (meal: EnhancedMeal) => {
    return isSetMeal ? meal.price.toFixed(2) : calculateAlaCartePrice(meal);
  };

  const renderNutritionalBenefits = (meal: EnhancedMeal) => (
    <div className="space-y-4">
      <div>
        <h4 className="font-semibold mb-2 flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-600" />
          Scientific Rationale
        </h4>
        <p className="text-sm text-muted-foreground">{meal.scientificRationale}</p>
      </div>
      
      <div>
        <h4 className="font-semibold mb-3">Key Nutritional Benefits</h4>
        <div className="space-y-3">
          {meal.nutritionalBenefits.map((benefit, index) => (
            <div key={index} className="border rounded-lg p-3 bg-gray-50">
              <div className="flex items-start justify-between mb-1">
                <span className="font-medium text-sm text-blue-700">{benefit.nutrient}</span>
                <Badge variant="outline" className="text-xs">{benefit.function}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{benefit.scientificBasis}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-semibold mb-2">Key Nutrients</h4>
        <div className="flex flex-wrap gap-1">
          {meal.keyNutrients.map((nutrient, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {nutrient}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSetMeal = (meal: EnhancedMeal) => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Soup className="w-4 h-4 text-orange-600" />
            <span className="font-medium">Starter</span>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{meal.setMeal.starter}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Utensils className="w-4 h-4 text-green-600" />
            <span className="font-medium">Main Course</span>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{meal.setMeal.main}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Cookie className="w-4 h-4 text-pink-600" />
            <span className="font-medium">Dessert</span>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{meal.setMeal.dessert}</p>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-blue-600" />
            <span className="font-medium">Beverage</span>
          </div>
          <p className="text-sm text-muted-foreground pl-6">{meal.setMeal.drink}</p>
        </div>
      </div>
    </div>
  );

  const renderMealDetails = (meal: EnhancedMeal) => (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
      <div className="flex items-center gap-2">
        <Clock className="w-4 h-4 text-gray-500" />
        <span>{meal.preparationTime}</span>
      </div>
      <div className="flex items-center gap-2">
        <Thermometer className="w-4 h-4 text-gray-500" />
        <span className="capitalize">{meal.temperature}</span>
      </div>
      <div className="flex items-center gap-2">
        <Heart className="w-4 h-4 text-red-500" />
        <span>{meal.calories} cal</span>
      </div>
      <div className="flex items-center gap-2">
        <ChefHat className="w-4 h-4 text-gray-500" />
        <span className="capitalize">{meal.texture}</span>
      </div>
    </div>
  );

  if (meals.length === 0) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardContent className="text-center py-12">
          <Utensils className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold mb-2">No Meals Found</h3>
          <p className="text-muted-foreground">
            We couldn't find meals matching your preferences. Please adjust your dietary restrictions or try again.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="w-8 h-8 text-purple-600" />
          Your Personalized Meal Recommendations
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Based on advanced nutritional science and your emotional state, we've crafted these meals to optimize your mood and well-being.
        </p>
      </div>

      {/* Set Meal vs À La Carte Toggle */}
      <Card className="max-w-md mx-auto bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <Label htmlFor="meal-type" className="text-base font-semibold">
                {isSetMeal ? 'Complete Set Meal' : 'À La Carte (Main Only)'}
              </Label>
              <p className="text-xs text-muted-foreground">
                {isSetMeal 
                  ? 'Full 4-course experience with starter, main, dessert & drink' 
                  : 'Main course only - perfect for a quick meal'}
              </p>
            </div>
            <Switch
              id="meal-type"
              checked={isSetMeal}
              onCheckedChange={setIsSetMeal}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {meals.map((meal) => (
          <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <div className="relative">
              <img 
                src={meal.image} 
                alt={meal.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';
                }}
              />
              <div className="absolute top-4 right-4 space-y-2">
                <Badge className="bg-white/90 text-gray-800 text-base font-bold block">
                  ${getCurrentPrice(meal)}
                </Badge>
                <Badge variant="secondary" className="bg-blue-600 text-white text-xs block">
                  {isSetMeal ? 'Set Meal' : 'À La Carte'}
                </Badge>
              </div>
              <div className="absolute bottom-4 left-4">
                <Badge variant="secondary" className="bg-black/70 text-white">
                  {meal.moodGoal}
                </Badge>
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-xl">{meal.name}</CardTitle>
              <p className="text-sm text-muted-foreground">{meal.description}</p>
            </CardHeader>

            <CardContent className="space-y-4">
              {renderMealDetails(meal)}

              <Separator />

              {isSetMeal && (
                <>
                  <div>
                    <h4 className="font-semibold mb-2 text-sm">Complete Set Includes:</h4>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <Soup className="w-3 h-3 text-orange-600" />
                        <span>Starter</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Utensils className="w-3 h-3 text-green-600" />
                        <span>Main Course</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Cookie className="w-3 h-3 text-pink-600" />
                        <span>Dessert</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Coffee className="w-3 h-3 text-blue-600" />
                        <span>Beverage</span>
                      </div>
                    </div>
                  </div>
                  <Separator />
                </>
              )}

              <div>
                <h4 className="font-semibold mb-2">Sensory Experience</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Flavor:</span> {meal.flavor}</div>
                  <div><span className="font-medium">Aroma:</span> {meal.aromatherapy}</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Dietary Information</h4>
                <div className="flex flex-wrap gap-1 mb-2">
                  {meal.dietaryTags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      <Leaf className="w-3 h-3 mr-1" />
                      {tag}
                    </Badge>
                  ))}
                </div>
                {meal.allergens.length > 0 && (
                  <div className="flex items-start gap-2 text-xs text-amber-700 bg-amber-50 p-2 rounded">
                    <AlertTriangle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    <span>Contains: {meal.allergens.join(', ')}</span>
                  </div>
                )}
              </div>

              <Button 
                onClick={() => handleSelectMeal(meal)}
                className="w-full"
                size="lg"
              >
                <DollarSign className="w-4 h-4 mr-2" />
                Choose {isSetMeal ? 'Set Meal' : 'Main Course'} - ${getCurrentPrice(meal)}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View Modal */}
      {selectedMeal && (
        <Card className="w-full max-w-6xl mx-auto mt-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <ChefHat className="w-6 h-6 text-purple-600" />
              {selectedMeal.name} - {isSetMeal ? 'Complete Set Meal Experience' : 'Main Course Selection'}
            </CardTitle>
            <div className="flex items-center gap-4 mt-2">
              <Badge className="text-lg font-bold">
                ${getCurrentPrice(selectedMeal)}
              </Badge>
              <Badge variant="secondary">
                {isSetMeal ? 'Set Meal (4 Courses)' : 'À La Carte (Main Only)'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue={isSetMeal ? "set-meal" : "main-course"} className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value={isSetMeal ? "set-meal" : "main-course"}>
                  {isSetMeal ? 'Complete Set Meal' : 'Main Course'}
                </TabsTrigger>
                <TabsTrigger value="nutrition">Nutritional Science</TabsTrigger>
                <TabsTrigger value="experience">Sensory Experience</TabsTrigger>
              </TabsList>

              <TabsContent value="set-meal" className="mt-6">
                {isSetMeal ? renderSetMeal(selectedMeal) : (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Utensils className="w-5 h-5 text-green-600" />
                      <span className="font-semibold text-lg">Main Course</span>
                    </div>
                    <p className="text-muted-foreground pl-7">{selectedMeal.setMeal.main}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="main-course" className="mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Utensils className="w-5 h-5 text-green-600" />
                    <span className="font-semibold text-lg">Main Course</span>
                  </div>
                  <p className="text-muted-foreground pl-7">{selectedMeal.setMeal.main}</p>
                </div>
              </TabsContent>

              <TabsContent value="nutrition" className="mt-6">
                {renderNutritionalBenefits(selectedMeal)}
              </TabsContent>

              <TabsContent value="experience" className="mt-6">
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Sensory Profile</h4>
                      <div className="space-y-3">
                        <div>
                          <span className="font-medium text-sm">Texture Experience:</span>
                          <p className="text-sm text-muted-foreground">{selectedMeal.texture}</p>
                        </div>
                        <div>
                          <span className="font-medium text-sm">Flavor Journey:</span>
                          <p className="text-sm text-muted-foreground">{selectedMeal.flavor}</p>
                        </div>
                        <div>
                          <span className="font-medium text-sm">Aromatherapy:</span>
                          <p className="text-sm text-muted-foreground">{selectedMeal.aromatherapy}</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Meal Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Preparation Time:</span>
                          <span>{selectedMeal.preparationTime}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Temperature:</span>
                          <span className="capitalize">{selectedMeal.temperature}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Calories:</span>
                          <span>{selectedMeal.calories}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Price Category:</span>
                          <span className="capitalize">{selectedMeal.priceCategory}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-3">Why This Meal Works for You</h4>
                    <p className="text-sm text-muted-foreground bg-gray-50 p-4 rounded-lg">
                      {EnhancedEmotionAnalyzer.getNutritionalExplanation(selectedMeal)}
                    </p>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}