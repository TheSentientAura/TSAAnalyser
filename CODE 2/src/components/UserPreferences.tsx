import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserPreferences as UserPreferencesType } from '@/lib/emotionAnalyzer';
import { Settings, DollarSign, Utensils, Calendar } from 'lucide-react';

interface UserPreferencesProps {
  preferences: UserPreferencesType;
  onPreferencesChange: (preferences: UserPreferencesType) => void;
}

export default function UserPreferences({ preferences, onPreferencesChange }: UserPreferencesProps) {
  const updatePreferences = (updates: Partial<UserPreferencesType>) => {
    onPreferencesChange({ ...preferences, ...updates });
  };

  const toggleDietaryRestriction = (restriction: string) => {
    const updated = preferences.dietaryRestrictions.includes(restriction)
      ? preferences.dietaryRestrictions.filter(r => r !== restriction)
      : [...preferences.dietaryRestrictions, restriction];
    
    updatePreferences({ dietaryRestrictions: updated });
  };

  const toggleAllergy = (allergy: string) => {
    const updated = preferences.allergies.includes(allergy)
      ? preferences.allergies.filter(a => a !== allergy)
      : [...preferences.allergies, allergy];
    
    updatePreferences({ allergies: updated });
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-6 h-6 text-orange-600" />
          Personal Preferences
        </CardTitle>
        <p className="text-muted-foreground">
          Help us customize your perfect meal experience
        </p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Price Range */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Price Range
          </Label>
          <Select 
            value={preferences.priceRange} 
            onValueChange={(value: 'budget' | 'moderate' | 'premium' | 'luxury') => updatePreferences({ priceRange: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select your budget" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="budget">Budget ($15-25)</SelectItem>
              <SelectItem value="moderate">Moderate ($25-40)</SelectItem>
              <SelectItem value="premium">Premium ($40-65)</SelectItem>
              <SelectItem value="luxury">Luxury ($65+)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Dietary Restrictions */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <Utensils className="w-4 h-4" />
            Dietary Preferences
          </Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              'vegetarian',
              'vegan',
              'gluten-free',
              'dairy-free',
              'halal',
              'kosher',
              'pescatarian',
              'keto'
            ].map((restriction) => (
              <div key={restriction} className="flex items-center space-x-2">
                <Checkbox
                  id={restriction}
                  checked={preferences.dietaryRestrictions.includes(restriction)}
                  onCheckedChange={() => toggleDietaryRestriction(restriction)}
                />
                <Label 
                  htmlFor={restriction} 
                  className="text-sm capitalize cursor-pointer"
                >
                  {restriction.replace('-', ' ')}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Taste Preferences */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Spice Level</Label>
            <Select 
              value={preferences.spiceLevel} 
              onValueChange={(value: 'mild' | 'medium' | 'spicy') => updatePreferences({ spiceLevel: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mild">Mild</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="spicy">Spicy</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Sweetness Level</Label>
            <Select 
              value={preferences.sweetness} 
              onValueChange={(value: 'low' | 'medium' | 'high') => updatePreferences({ sweetness: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Occasion */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Special Occasion (Optional)
          </Label>
          <Select 
            value={preferences.occasion || 'none'} 
            onValueChange={(value) => updatePreferences({ occasion: value === 'none' ? undefined : value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select if applicable" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No special occasion</SelectItem>
              <SelectItem value="birthday">Birthday</SelectItem>
              <SelectItem value="anniversary">Anniversary</SelectItem>
              <SelectItem value="date-night">Date Night</SelectItem>
              <SelectItem value="celebration">Celebration</SelectItem>
              <SelectItem value="business-meal">Business Meal</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Allergies */}
        <div className="space-y-3">
          <Label>Food Allergies</Label>
          <div className="grid grid-cols-2 gap-3">
            {[
              'nuts',
              'shellfish',
              'eggs',
              'soy',
              'wheat',
              'fish',
              'sesame',
              'sulfites'
            ].map((allergy) => (
              <div key={allergy} className="flex items-center space-x-2">
                <Checkbox
                  id={allergy}
                  checked={preferences.allergies.includes(allergy)}
                  onCheckedChange={() => toggleAllergy(allergy)}
                />
                <Label 
                  htmlFor={allergy} 
                  className="text-sm capitalize cursor-pointer"
                >
                  {allergy}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Current Preferences Summary */}
        {(preferences.dietaryRestrictions.length > 0 || preferences.allergies.length > 0) && (
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium mb-2">Your Preferences Summary:</h4>
            <div className="flex flex-wrap gap-2">
              {preferences.dietaryRestrictions.map(restriction => (
                <Badge key={restriction} variant="secondary">
                  {restriction.replace('-', ' ')}
                </Badge>
              ))}
              {preferences.allergies.map(allergy => (
                <Badge key={allergy} variant="destructive">
                  No {allergy}
                </Badge>
              ))}
              <Badge variant="outline">
                {preferences.priceRange} budget
              </Badge>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}