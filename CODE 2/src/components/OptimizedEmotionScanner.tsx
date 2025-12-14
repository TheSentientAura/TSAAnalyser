import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Brain, Sparkles, MessageSquare, Lightbulb } from 'lucide-react';
import { EnhancedEmotionAnalyzer, EmotionAnalysis } from '@/lib/enhancedEmotionAnalyzer';

interface OptimizedEmotionScannerProps {
  onEmotionAnalyzed: (analysis: EmotionAnalysis) => void;
}

export default function OptimizedEmotionScanner({ onEmotionAnalyzed }: OptimizedEmotionScannerProps) {
  const [emotionInput, setEmotionInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const emotionExamples = [
    { text: "I feel overwhelmed with work and can't seem to focus on anything", emotion: "Stressed & Anxious" },
    { text: "I'm feeling really down today, everything seems gray and meaningless", emotion: "Sad & Empty" },
    { text: "I had a great day! Everything went well and I'm feeling energized", emotion: "Happy & Energetic" },
    { text: "I'm so angry about what happened, I can't stop thinking about it", emotion: "Angry & Frustrated" },
    { text: "I feel lonely and disconnected from everyone around me", emotion: "Lonely & Isolated" },
    { text: "I'm exhausted and have no energy to do anything", emotion: "Tired & Fatigued" }
  ];

  const handleAnalyze = async () => {
    if (!emotionInput.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate processing time for better UX
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const analysis = EnhancedEmotionAnalyzer.analyzeEmotion(emotionInput);
    setIsAnalyzing(false);
    onEmotionAnalyzed(analysis);
  };

  const handleExampleClick = (example: string) => {
    setEmotionInput(example);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      <Card className="border-purple-200 shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <MessageSquare className="w-7 h-7 text-purple-600" />
            Text-Based Emotion Analysis
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            Describe how you're feeling right now. Be as detailed as you like - the more you share, 
            the better we can understand your emotional state and recommend the perfect meal.
          </p>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Example Prompts */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <h4 className="font-semibold">Need inspiration? Try these examples:</h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {emotionExamples.map((example, index) => (
                <Card 
                  key={index}
                  className="cursor-pointer hover:bg-purple-50 transition-colors border-purple-100"
                  onClick={() => handleExampleClick(example.text)}
                >
                  <CardContent className="p-4">
                    <Badge variant="outline" className="mb-2 text-xs">
                      {example.emotion}
                    </Badge>
                    <p className="text-sm text-muted-foreground">"{example.text}"</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Text Input */}
          <div className="space-y-3">
            <label className="font-semibold flex items-center gap-2">
              <Brain className="w-5 h-5 text-blue-600" />
              How are you feeling right now?
            </label>
            <Textarea
              value={emotionInput}
              onChange={(e) => setEmotionInput(e.target.value)}
              placeholder="I'm feeling... (describe your emotions, thoughts, physical sensations, what happened today, etc.)"
              className="min-h-32 text-base"
            />
            <p className="text-xs text-muted-foreground">
              💡 Tip: Include details about your mood, energy level, physical sensations, and what's on your mind
            </p>
          </div>

          {/* Analyze Button */}
          <Button 
            onClick={handleAnalyze}
            disabled={!emotionInput.trim() || isAnalyzing}
            size="lg"
            className="w-full h-12 text-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
          >
            {isAnalyzing ? (
              <>
                <Brain className="w-5 h-5 mr-2 animate-pulse" />
                Analyzing Your Emotional State...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Analyze & Get Meal Recommendations
              </>
            )}
          </Button>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Brain className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
            <div className="space-y-1">
              <h4 className="font-semibold text-blue-900">How Text Analysis Works</h4>
              <p className="text-sm text-blue-800">
                Our advanced natural language processing analyzes your words to identify emotional patterns, 
                intensity levels, and underlying mood states. We then match these insights with scientifically-backed 
                meals designed to support your journey toward emotional balance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}