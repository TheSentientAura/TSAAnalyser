import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Camera, Mic, Brain, Scan } from 'lucide-react';
import { EmotionAnalysis, EmotionAnalyzer } from '@/lib/emotionAnalyzer';

interface EmotionScannerProps {
  onEmotionAnalyzed: (analysis: EmotionAnalysis) => void;
}

export default function EmotionScanner({ onEmotionAnalyzed }: EmotionScannerProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [facialScanActive, setFacialScanActive] = useState(false);
  const [voiceScanActive, setVoiceScanActive] = useState(false);

  const simulateScan = async () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate facial scanning
    setFacialScanActive(true);
    for (let i = 0; i <= 30; i++) {
      setScanProgress(i);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    setFacialScanActive(false);

    // Simulate voice analysis
    setVoiceScanActive(true);
    for (let i = 30; i <= 60; i++) {
      setScanProgress(i);
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    setVoiceScanActive(false);

    // Simulate AI processing
    for (let i = 60; i <= 100; i++) {
      setScanProgress(i);
      await new Promise(resolve => setTimeout(resolve, 30));
    }

    // Generate emotion analysis
    const analysis = EmotionAnalyzer.analyzeEmotion(
      { intensity: Math.random() * 0.8 + 0.2 }, // Simulated facial data
      { tone: 'neutral' }, // Simulated voice data
      userInput
    );

    onEmotionAnalyzed(analysis);
    setIsScanning(false);
    setScanProgress(0);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-2xl">
          <Brain className="w-8 h-8 text-purple-600" />
          Emotional Intelligence Scanner
        </CardTitle>
        <p className="text-muted-foreground">
          Let our AI analyze your emotional state to craft the perfect meal
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* User Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium">How are you feeling today?</label>
          <Textarea
            placeholder="Tell us about your mood, feelings, or what's on your mind..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            className="min-h-[100px]"
          />
        </div>

        {/* Scanning Interface */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className={`border-2 transition-colors ${facialScanActive ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
            <CardContent className="p-4 text-center">
              <Camera className={`w-12 h-12 mx-auto mb-2 ${facialScanActive ? 'text-blue-600' : 'text-gray-400'}`} />
              <h3 className="font-medium">Facial Expression Analysis</h3>
              <p className="text-sm text-muted-foreground">Analyzing micro-expressions</p>
              {facialScanActive && (
                <Badge variant="secondary" className="mt-2">Scanning...</Badge>
              )}
            </CardContent>
          </Card>

          <Card className={`border-2 transition-colors ${voiceScanActive ? 'border-green-500 bg-green-50' : 'border-gray-200'}`}>
            <CardContent className="p-4 text-center">
              <Mic className={`w-12 h-12 mx-auto mb-2 ${voiceScanActive ? 'text-green-600' : 'text-gray-400'}`} />
              <h3 className="font-medium">Voice Tone Analysis</h3>
              <p className="text-sm text-muted-foreground">Detecting emotional prosody</p>
              {voiceScanActive && (
                <Badge variant="secondary" className="mt-2">Analyzing...</Badge>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        {isScanning && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Processing emotional data...</span>
              <span>{scanProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
          </div>
        )}

        {/* Scan Button */}
        <Button 
          onClick={simulateScan}
          disabled={isScanning || !userInput.trim()}
          className="w-full h-12 text-lg"
          size="lg"
        >
          {isScanning ? (
            <>
              <Scan className="w-5 h-5 mr-2 animate-spin" />
              Analyzing Your Emotions...
            </>
          ) : (
            <>
              <Brain className="w-5 h-5 mr-2" />
              Begin Emotional Analysis
            </>
          )}
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          Your emotional data is processed locally and never stored or shared
        </p>
      </CardContent>
    </Card>
  );
}