import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import OptimizedEmotionScanner from '@/components/OptimizedEmotionScanner';
import RealEmotionScanner from '@/components/RealEmotionScanner';
import UserPreferences from '@/components/UserPreferences';
import EnhancedMealRecommendation from '@/components/EnhancedMealRecommendation';
import EmotionalJourney from '@/components/EmotionalJourney';
import { EmotionAnalysis, EnhancedEmotionAnalyzer, UserPreferences as UserPreferencesType } from '@/lib/enhancedEmotionAnalyzer';
import { EnhancedMeal } from '@/data/expandedMealDatabase';
import { Brain, Utensils, Heart, Sparkles, ArrowLeft, Camera, Zap, Microscope } from 'lucide-react';
import { getSessionId, saveMoodAnalysis, saveUserPreferences, saveOrder, MoodAnalysis, UserPreference, Order } from '@/lib/supabase';

type AppStep = 'welcome' | 'preferences' | 'scanning' | 'recommendations' | 'journey';
type ScannerMode = 'real' | 'optimized';

export default function Index() {
  const [currentStep, setCurrentStep] = useState<AppStep>('welcome');
  const [scannerMode, setScannerMode] = useState<ScannerMode | null>(null);
  const [emotionAnalysis, setEmotionAnalysis] = useState<EmotionAnalysis | null>(null);
  const [moodAnalysisId, setMoodAnalysisId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string>('');
  const [userPreferences, setUserPreferences] = useState<UserPreferencesType>({
    dietaryRestrictions: [],
    priceRange: 'moderate',
    spiceLevel: 'medium',
    sweetness: 'medium',
    allergies: []
  });
  const [recommendedMeals, setRecommendedMeals] = useState<EnhancedMeal[]>([]);
  const [selectedMeal, setSelectedMeal] = useState<EnhancedMeal | null>(null);
  const [isSetMeal, setIsSetMeal] = useState(true);

  useEffect(() => {
    // Initialize session ID on component mount
    const id = getSessionId();
    setSessionId(id);
  }, []);

  const handleEmotionAnalyzed = async (analysis: EmotionAnalysis) => {
    setEmotionAnalysis(analysis);
    const meals = EnhancedEmotionAnalyzer.recommendMeals(analysis, userPreferences);
    setRecommendedMeals(meals);

    // Save mood analysis to database
    const moodData: MoodAnalysis = {
      session_id: sessionId,
      primary_emotion: analysis.primaryEmotion,
      intensity: analysis.intensity,
      secondary_emotions: analysis.secondaryEmotions || [],
      mood_goal: analysis.moodGoal,
      analysis_method: scannerMode || undefined,
      confidence: analysis.confidence
    };

    const analysisId = await saveMoodAnalysis(moodData);
    if (analysisId) {
      setMoodAnalysisId(analysisId);
      console.log('Mood analysis saved successfully with ID:', analysisId);
    }

    setCurrentStep('recommendations');
  };

  const handlePreferencesChange = async (newPreferences: UserPreferencesType) => {
    setUserPreferences(newPreferences);

    // Save user preferences to database
    const prefData: UserPreference = {
      session_id: sessionId,
      dietary_restrictions: newPreferences.dietaryRestrictions,
      price_range: newPreferences.priceRange,
      spice_level: newPreferences.spiceLevel,
      sweetness: newPreferences.sweetness,
      allergies: newPreferences.allergies
    };

    const saved = await saveUserPreferences(prefData);
    if (saved) {
      console.log('User preferences saved successfully');
    }
  };

  const handleMealSelected = (meal: EnhancedMeal, isSet: boolean) => {
    setSelectedMeal(meal);
    setIsSetMeal(isSet);
    setCurrentStep('journey');
  };

  const handleOrderMeal = async () => {
    if (!selectedMeal || !emotionAnalysis) return;

    const mealType = isSetMeal ? 'complete set meal' : 'main course';
    const price = isSetMeal ? selectedMeal.price : selectedMeal.price * 0.7;

    // Save order to database
    const orderData: Order = {
      session_id: sessionId,
      mood_analysis_id: moodAnalysisId || undefined,
      meal_id: selectedMeal.id,
      meal_name: selectedMeal.name,
      meal_type: mealType,
      price: price,
      primary_emotion: emotionAnalysis.primaryEmotion,
      mood_goal: emotionAnalysis.moodGoal,
      dietary_restrictions: userPreferences.dietaryRestrictions,
      allergies: userPreferences.allergies
    };

    const saved = await saveOrder(orderData);
    if (saved) {
      console.log('Order saved successfully');
    }

    alert(`Thank you for your order! Your ${mealType} (${selectedMeal.name}) for $${price.toFixed(2)} will be prepared with precision and care. Our chef will begin creating your personalized nutrition experience using the finest ingredients selected for your specific emotional and nutritional needs.`);
  };

  const handleStartOver = () => {
    setCurrentStep('welcome');
    setScannerMode(null);
    setEmotionAnalysis(null);
    setMoodAnalysisId(null);
    setRecommendedMeals([]);
    setSelectedMeal(null);
    setIsSetMeal(true);
  };

  const goBack = () => {
    switch (currentStep) {
      case 'preferences':
        setCurrentStep('welcome');
        break;
      case 'scanning':
        setCurrentStep('preferences');
        setScannerMode(null);
        break;
      case 'recommendations':
        setCurrentStep('scanning');
        break;
      case 'journey':
        setCurrentStep('recommendations');
        break;
    }
  };

  const renderWelcome = () => (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 p-6">
      <div className="text-center space-y-8 max-w-4xl">
        <div className="space-y-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            The Sentient Aura
          </h1>
          <p className="text-2xl text-muted-foreground">
            The World's First Scientifically-Driven Emotional Nutrition Experience
          </p>
        </div>

        <Card className="bg-white/80 backdrop-blur-sm border-purple-200 shadow-xl">
          <CardContent className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                  <Camera className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="font-semibold">Multi-Modal Analysis</h3>
                <p className="text-sm text-muted-foreground">
                  Advanced facial recognition, voice analysis, and micro-expression detection using your camera and microphone
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <Microscope className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="font-semibold">Nutritional Psychiatry</h3>
                <p className="text-sm text-muted-foreground">
                  Evidence-based meal design using omega-3s, tryptophan, magnesium, and other mood-regulating nutrients
                </p>
              </div>

              <div className="text-center space-y-3">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
                  <Utensils className="w-8 h-8 text-indigo-600" />
                </div>
                <h3 className="font-semibold">Multiple Meal Options</h3>
                <p className="text-sm text-muted-foreground">
                  Choose from 3+ meals per emotion, with set meal or à la carte options tailored to your dietary needs
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap justify-center gap-2">
                <Badge variant="secondary">Facial Micro-expressions</Badge>
                <Badge variant="secondary">Voice Prosody Analysis</Badge>
                <Badge variant="secondary">Serotonin Optimization</Badge>
                <Badge variant="secondary">GABA System Support</Badge>
                <Badge variant="secondary">Anti-inflammatory</Badge>
              </div>

              <p className="text-center text-muted-foreground max-w-2xl mx-auto">
                Our AI analyzes your facial expressions, micro-expressions, voice tone, speech patterns, and emotional input 
                to craft scientifically-backed meals that optimize neurotransmitter production and guide your mood to the 
                desired state—whether comfort, calm, or balance.
              </p>

              {/* Scientific Features */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h4 className="font-semibold text-center mb-4 text-blue-900">Scientific Foundation</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="font-medium text-blue-800 mb-2">Neurotransmitter Support</h5>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Tryptophan + Complex carbs → Serotonin boost</li>
                      <li>• Omega-3 EPA/DHA → Reduced inflammation</li>
                      <li>• Magnesium → GABA system support</li>
                      <li>• B-vitamins → Energy metabolism</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-blue-800 mb-2">Mood Regulation</h5>
                    <ul className="space-y-1 text-blue-700">
                      <li>• Zinc → Anxiety reduction</li>
                      <li>• Iron + Vitamin C → Cognitive clarity</li>
                      <li>• Adaptogens → Stress hormone balance</li>
                      <li>• Probiotics → Gut-brain axis optimization</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Button 
          onClick={() => setCurrentStep('preferences')}
          size="lg"
          className="h-14 px-8 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
        >
          <Sparkles className="w-6 h-6 mr-2" />
          Begin Your Scientific Nutrition Journey
        </Button>

        <p className="text-sm text-muted-foreground">
          Experience the future of evidence-based emotional wellness through precision nutrition and real-time emotion detection
        </p>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentStep) {
      case 'welcome':
        return renderWelcome();
      
      case 'preferences':
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Personal Preferences & Dietary Profile</h2>
                <p className="text-muted-foreground">
                  Help us customize your nutritional experience to your specific needs and restrictions
                </p>
              </div>
              
              <UserPreferences 
                preferences={userPreferences}
                onPreferencesChange={handlePreferencesChange}
              />
              
              <div className="flex justify-center">
                <Button 
                  onClick={() => setCurrentStep('scanning')}
                  size="lg"
                  className="h-12 px-8"
                >
                  Continue to Emotional Analysis
                </Button>
              </div>
            </div>
          </div>
        );

      case 'scanning':
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold">Emotional State Analysis</h2>
                <p className="text-muted-foreground">
                  Choose your preferred analysis method to get personalized meal recommendations
                </p>
              </div>
              
              {!scannerMode ? (
                <Card className="bg-white shadow-lg">
                  <CardContent className="p-8">
                    <h3 className="text-xl font-semibold text-center mb-6">Select Your Analysis Method</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card 
                        className="cursor-pointer hover:shadow-xl transition-all border-2 border-blue-200 bg-blue-50"
                        onClick={() => setScannerMode('real')}
                      >
                        <CardContent className="p-6 text-center space-y-4">
                          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                            <Camera className="w-10 h-10 text-blue-600" />
                          </div>
                          <div>
                            <Badge className="mb-2 bg-blue-600">Recommended</Badge>
                            <h4 className="font-bold text-lg">Camera & Microphone Analysis</h4>
                            <p className="text-sm text-muted-foreground mt-2">
                              Most accurate analysis using facial expressions, voice tone, and micro-expressions
                            </p>
                          </div>
                          <div className="text-xs text-blue-700 space-y-1">
                            <p>✓ Facial expression detection</p>
                            <p>✓ Voice pattern analysis</p>
                            <p>✓ Body language recognition</p>
                            <p>✓ Optional text input</p>
                          </div>
                        </CardContent>
                      </Card>

                      <Card 
                        className="cursor-pointer hover:shadow-xl transition-all border-2 border-purple-200"
                        onClick={() => setScannerMode('optimized')}
                      >
                        <CardContent className="p-6 text-center space-y-4">
                          <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
                            <Zap className="w-10 h-10 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-bold text-lg">Text-Only Analysis</h4>
                            <p className="text-sm text-muted-foreground mt-2">
                              Fast and private emotion detection through natural language processing
                            </p>
                          </div>
                          <div className="text-xs text-purple-700 space-y-1">
                            <p>✓ Advanced NLP analysis</p>
                            <p>✓ Quick processing</p>
                            <p>✓ No camera/mic needed</p>
                            <p>✓ Complete privacy</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              ) : scannerMode === 'real' ? (
                <RealEmotionScanner onEmotionAnalyzed={handleEmotionAnalyzed} />
              ) : (
                <OptimizedEmotionScanner onEmotionAnalyzed={handleEmotionAnalyzed} />
              )}
            </div>
          </div>
        );

      case 'recommendations':
        return (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto space-y-6">
              <EnhancedMealRecommendation 
                meals={recommendedMeals}
                onSelectMeal={handleMealSelected}
              />
            </div>
          </div>
        );

      case 'journey':
        return selectedMeal && emotionAnalysis ? (
          <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-6xl mx-auto">
              <EmotionalJourney
                selectedMeal={selectedMeal}
                emotionAnalysis={emotionAnalysis}
                onOrderMeal={handleOrderMeal}
                onStartOver={handleStartOver}
                isSetMeal={isSetMeal}
              />
            </div>
          </div>
        ) : null;

      default:
        return renderWelcome();
    }
  };

  return (
    <div className="min-h-screen">
      {/* Navigation Header */}
      {currentStep !== 'welcome' && (
        <div className="bg-white border-b shadow-sm sticky top-0 z-10">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                onClick={goBack}
                variant="ghost"
                size="sm"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <h1 className="text-xl font-bold text-purple-600">The Sentient Aura</h1>
              {currentStep === 'scanning' && scannerMode && (
                <Badge variant="outline">
                  {scannerMode === 'real' ? 'Camera & Microphone' : 'Text Only'}
                </Badge>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <Badge variant={currentStep === 'preferences' ? 'default' : 'secondary'}>
                Profile
              </Badge>
              <Badge variant={currentStep === 'scanning' ? 'default' : 'secondary'}>
                Analysis
              </Badge>
              <Badge variant={currentStep === 'recommendations' ? 'default' : 'secondary'}>
                Meals
              </Badge>
              <Badge variant={currentStep === 'journey' ? 'default' : 'secondary'}>
                Experience
              </Badge>
            </div>
          </div>
        </div>
      )}

      {renderContent()}
    </div>
  );
}