import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { EnhancedMeal } from '@/data/expandedMealDatabase';
import { EmotionAnalysis } from '@/lib/enhancedEmotionAnalyzer';
import { 
  Heart, TrendingUp, Brain, Sparkles, CheckCircle, 
  ArrowRight, RotateCcw, ShoppingCart, Clock,
  Utensils, Coffee, Cookie, Soup
} from 'lucide-react';

interface EmotionalJourneyProps {
  selectedMeal: EnhancedMeal;
  emotionAnalysis: EmotionAnalysis;
  onOrderMeal: () => void;
  onStartOver: () => void;
  isSetMeal: boolean;
}

export default function EmotionalJourney({ 
  selectedMeal, 
  emotionAnalysis, 
  onOrderMeal, 
  onStartOver,
  isSetMeal 
}: EmotionalJourneyProps) {
  const [journeyProgress, setJourneyProgress] = useState(0);
  const [currentPhase, setCurrentPhase] = useState(0);

  const journeyPhases = [
    {
      title: 'Current Emotional State',
      description: `You're experiencing ${emotionAnalysis.primaryEmotion} with ${Math.round(emotionAnalysis.intensity * 100)}% intensity`,
      icon: Heart,
      color: 'text-red-500'
    },
    {
      title: 'Nutritional Intervention',
      description: `${selectedMeal.name} provides targeted nutrients to support your mood goal`,
      icon: Brain,
      color: 'text-purple-500'
    },
    {
      title: 'Neurochemical Response',
      description: `Key nutrients begin optimizing neurotransmitter production and balance`,
      icon: TrendingUp,
      color: 'text-blue-500'
    },
    {
      title: 'Desired Emotional State',
      description: `Achieving ${emotionAnalysis.moodGoal} through scientifically-proven nutrition`,
      icon: Sparkles,
      color: 'text-green-500'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setJourneyProgress(prev => {
        const newProgress = prev + 2;
        const newPhase = Math.floor(newProgress / 25);
        setCurrentPhase(Math.min(newPhase, journeyPhases.length - 1));
        
        if (newProgress >= 100) {
          clearInterval(timer);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  const getCurrentPrice = () => {
    return isSetMeal ? selectedMeal.price.toFixed(2) : (selectedMeal.price * 0.7).toFixed(2);
  };

  const renderSetMealBreakdown = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card className="border-orange-200 bg-orange-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Soup className="w-5 h-5 text-orange-600" />
            <h4 className="font-semibold">Starter</h4>
          </div>
          <p className="text-sm text-muted-foreground">{selectedMeal.setMeal.starter}</p>
        </CardContent>
      </Card>

      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Utensils className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold">Main Course</h4>
          </div>
          <p className="text-sm text-muted-foreground">{selectedMeal.setMeal.main}</p>
        </CardContent>
      </Card>

      <Card className="border-pink-200 bg-pink-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Cookie className="w-5 h-5 text-pink-600" />
            <h4 className="font-semibold">Dessert</h4>
          </div>
          <p className="text-sm text-muted-foreground">{selectedMeal.setMeal.dessert}</p>
        </CardContent>
      </Card>

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Coffee className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold">Beverage</h4>
          </div>
          <p className="text-sm text-muted-foreground">{selectedMeal.setMeal.drink}</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderMainCourseOnly = () => (
    <Card className="border-green-200 bg-green-50">
      <CardContent className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <Utensils className="w-6 h-6 text-green-600" />
          <h4 className="font-semibold text-lg">Main Course</h4>
        </div>
        <p className="text-muted-foreground">{selectedMeal.setMeal.main}</p>
      </CardContent>
    </Card>
  );

  const renderNutritionalScience = () => (
    <div className="space-y-4">
      <h4 className="font-semibold text-lg">How This Meal Will Transform Your Mood</h4>
      
      <div className="bg-blue-50 rounded-lg p-4">
        <h5 className="font-medium text-blue-900 mb-2">Scientific Rationale</h5>
        <p className="text-sm text-blue-800">{selectedMeal.scientificRationale}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {selectedMeal.nutritionalBenefits.slice(0, 2).map((benefit, index) => (
          <Card key={index} className="border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h6 className="font-medium text-purple-700">{benefit.nutrient}</h6>
                <Badge variant="outline" className="text-xs">{benefit.function}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{benefit.scientificBasis}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div>
        <h5 className="font-medium mb-2">Key Active Nutrients</h5>
        <div className="flex flex-wrap gap-2">
          {selectedMeal.keyNutrients.map((nutrient, index) => (
            <Badge key={index} variant="secondary" className="text-xs">
              {nutrient}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
          Your Emotional Transformation Journey
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Experience how {selectedMeal.name} will guide your emotional state from {emotionAnalysis.primaryEmotion} to {emotionAnalysis.moodGoal} through targeted nutrition
        </p>
        <Badge className="text-lg font-bold">
          {isSetMeal ? 'Complete Set Meal' : 'Main Course Only'} - ${getCurrentPrice()}
        </Badge>
      </div>

      {/* Journey Visualization */}
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-purple-600" />
            Neurochemical Transformation Process
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            {journeyPhases.map((phase, index) => {
              const Icon = phase.icon;
              const isActive = index <= currentPhase;
              const isCompleted = index < currentPhase;
              
              return (
                <div key={index} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                    isCompleted ? 'bg-green-100' : isActive ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    {isCompleted ? (
                      <CheckCircle className="w-6 h-6 text-green-600" />
                    ) : (
                      <Icon className={`w-6 h-6 ${isActive ? phase.color : 'text-gray-400'}`} />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <h4 className={`font-semibold ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                      {phase.title}
                    </h4>
                    <p className={`text-sm ${isActive ? 'text-muted-foreground' : 'text-gray-400'}`}>
                      {phase.description}
                    </p>
                  </div>
                  
                  {index < journeyPhases.length - 1 && (
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              );
            })}
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Transformation Progress</span>
              <span>{journeyProgress}%</span>
            </div>
            <Progress value={journeyProgress} className="h-3" />
          </div>
        </CardContent>
      </Card>

      {/* Meal Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Complete Set Meal or Main Course */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Utensils className="w-6 h-6 text-green-600" />
              {isSetMeal ? 'Your Complete Meal Experience' : 'Your Main Course Selection'}
            </CardTitle>
            {isSetMeal && (
              <p className="text-sm text-muted-foreground">
                A carefully orchestrated 4-course journey designed for optimal emotional impact
              </p>
            )}
          </CardHeader>
          <CardContent>
            {isSetMeal ? renderSetMealBreakdown() : renderMainCourseOnly()}
            
            <Separator className="my-4" />
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span>{selectedMeal.preparationTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-500" />
                <span>{selectedMeal.calories} calories</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Nutritional Science */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-6 h-6 text-purple-600" />
              The Science Behind Your Transformation
            </CardTitle>
          </CardHeader>
          <CardContent>
            {renderNutritionalScience()}
          </CardContent>
        </Card>
      </div>

      {/* Sensory Experience */}
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-600" />
            Complete Sensory Experience
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Flavor Journey</h4>
              <p className="text-sm text-muted-foreground">{selectedMeal.flavor}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Texture Experience</h4>
              <p className="text-sm text-muted-foreground">{selectedMeal.texture}</p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Aromatherapy</h4>
              <p className="text-sm text-muted-foreground">{selectedMeal.aromatherapy}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Meal Image */}
      <Card className="w-full max-w-4xl mx-auto overflow-hidden">
        <div className="relative">
          <img 
            src={selectedMeal.image} 
            alt={selectedMeal.name}
            className="w-full h-64 object-cover"
            onError={(e) => {
              e.currentTarget.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-2xl font-bold">{selectedMeal.name}</h3>
            <p className="text-lg">${getCurrentPrice()} - {isSetMeal ? 'Set Meal' : 'À La Carte'}</p>
          </div>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
        <Button 
          onClick={onOrderMeal}
          size="lg"
          className="flex-1 h-12 bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
        >
          <ShoppingCart className="w-5 h-5 mr-2" />
          Order {isSetMeal ? 'Set Meal' : 'Main Course'} - ${getCurrentPrice()}
        </Button>
        
        <Button 
          onClick={onStartOver}
          variant="outline"
          size="lg"
          className="flex-1 h-12"
        >
          <RotateCcw className="w-5 h-5 mr-2" />
          Start New Journey
        </Button>
      </div>

      <div className="text-center text-sm text-muted-foreground max-w-2xl mx-auto">
        <p>
          Your {isSetMeal ? 'complete meal experience' : 'main course'} will be prepared with precision and care, using the finest ingredients selected 
          specifically for their mood-enhancing properties. Each element has been chosen to support 
          your journey from {emotionAnalysis.primaryEmotion} to {emotionAnalysis.moodGoal}.
        </p>
      </div>
    </div>
  );
}