import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Brain, Smile, Frown, Meh, Angry, Zap, Moon } from 'lucide-react';

interface EmotionalCheckInProps {
  onEmotionSelected: (emotion: EmotionalState) => void;
  onSkip: () => void;
}

export interface EmotionalState {
  primary: string;
  intensity: number;
  notes?: string;
  bodyArea?: string;
  timestamp: string;
}

const emotions = [
  { name: 'Joy', icon: Smile, color: 'text-yellow-400', description: 'Feeling happy, content, or elated' },
  { name: 'Sadness', icon: Frown, color: 'text-blue-400', description: 'Feeling down, melancholy, or grieving' },
  { name: 'Anger', icon: Angry, color: 'text-red-400', description: 'Feeling frustrated, irritated, or enraged' },
  { name: 'Anxiety', icon: Zap, color: 'text-orange-400', description: 'Feeling worried, nervous, or overwhelmed' },
  { name: 'Peace', icon: Moon, color: 'text-indigo-400', description: 'Feeling calm, centered, or serene' },
  { name: 'Neutral', icon: Meh, color: 'text-gray-400', description: 'Feeling balanced or emotionally stable' },
];

const bodyAreas = [
  'Head/Mind', 'Throat/Voice', 'Heart/Chest', 'Stomach/Gut', 
  'Lower Belly', 'Shoulders', 'Back', 'Whole Body'
];

const EmotionalCheckIn: React.FC<EmotionalCheckInProps> = ({ onEmotionSelected, onSkip }) => {
  const [selectedEmotion, setSelectedEmotion] = useState<string>('');
  const [intensity, setIntensity] = useState<number>(5);
  const [notes, setNotes] = useState<string>('');
  const [bodyArea, setBodyArea] = useState<string>('');
  const [step, setStep] = useState<number>(1);

  const handleEmotionSelect = (emotionName: string) => {
    setSelectedEmotion(emotionName);
    setStep(2);
  };

  const handleComplete = () => {
    const emotionalState: EmotionalState = {
      primary: selectedEmotion,
      intensity,
      notes: notes.trim() || undefined,
      bodyArea: bodyArea || undefined,
      timestamp: new Date().toISOString(),
    };
    onEmotionSelected(emotionalState);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl mx-auto bg-black/60 backdrop-blur-lg rounded-3xl p-8 border border-yellow-400/20 shadow-2xl shadow-yellow-400/10"
      style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 20, 0.9) 100%)',
      }}
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Heart className="w-8 h-8 text-yellow-400 mr-3" />
          <Brain className="w-8 h-8 text-yellow-300" />
        </div>
        <h2 className="text-3xl font-bold text-yellow-300 mb-2">
          Check In With Grace
        </h2>
        <p className="text-yellow-100/80">
          How are you feeling right now? Let's explore your inner landscape with compassion.
        </p>
      </div>

      {step === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <h3 className="text-xl text-yellow-100 text-center mb-6">
            What emotion feels most present for you?
          </h3>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {emotions.map((emotion) => {
              const IconComponent = emotion.icon;
              return (
                <motion.button
                  key={emotion.name}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleEmotionSelect(emotion.name)}
                  className="p-6 bg-black/40 backdrop-blur rounded-2xl border border-yellow-400/20 hover:border-yellow-400/40 transition-all group hover:shadow-lg hover:shadow-yellow-400/20"
                >
                  <IconComponent className={`w-8 h-8 ${emotion.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
                  <h4 className="text-yellow-100 font-semibold mb-1">{emotion.name}</h4>
                  <p className="text-yellow-100/70 text-sm">{emotion.description}</p>
                </motion.button>
              );
            })}
          </div>

          <div className="flex justify-center mt-8">
            <button
              onClick={onSkip}
              className="text-yellow-200/60 hover:text-yellow-200/80 transition-colors"
            >
              Skip emotional check-in
            </button>
          </div>
        </motion.div>
      )}

      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="text-center">
            <h3 className="text-xl text-yellow-100 mb-2">
              You're feeling: <span className="text-yellow-300 font-semibold">{selectedEmotion}</span>
            </h3>
            <p className="text-yellow-100/80">Let's explore this a bit deeper...</p>
          </div>

          {/* Intensity Slider */}
          <div className="space-y-4">
            <label className="block text-yellow-100 font-medium">
              How intense is this feeling? ({intensity}/10)
            </label>
            <div className="px-4">
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full h-2 bg-black/40 rounded-lg appearance-none cursor-pointer kintsugi-slider"
                style={{
                  background: `linear-gradient(to right, #FFD700 0%, #FFD700 ${intensity * 10}%, rgba(0,0,0,0.4) ${intensity * 10}%, rgba(0,0,0,0.4) 100%)`
                }}
              />
              <div className="flex justify-between text-sm text-yellow-200/60 mt-2">
                <span>Gentle</span>
                <span>Intense</span>
              </div>
            </div>
          </div>

          {/* Body Area */}
          <div className="space-y-4">
            <label className="block text-yellow-100 font-medium">
              Where do you feel this in your body? (Optional)
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {bodyAreas.map((area) => (
                <button
                  key={area}
                  onClick={() => setBodyArea(area === bodyArea ? '' : area)}
                  className={`p-3 rounded-xl text-sm transition-all ${
                    bodyArea === area
                      ? 'bg-yellow-500/30 border-yellow-400/60 text-yellow-100 shadow-lg shadow-yellow-400/20'
                      : 'bg-black/30 border-yellow-400/20 text-yellow-200/70 hover:bg-black/50 hover:border-yellow-400/30'
                  } border`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="space-y-4">
            <label className="block text-yellow-100 font-medium">
              Any additional thoughts or context? (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="What's behind this feeling? Any insights you'd like to note..."
              className="w-full p-4 bg-black/30 border border-yellow-400/20 rounded-xl text-yellow-100 placeholder-yellow-200/40 focus:outline-none focus:border-yellow-400/40 focus:shadow-lg focus:shadow-yellow-400/10 resize-none h-24"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 pt-4">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-3 px-6 bg-black/40 hover:bg-black/60 border border-yellow-400/30 rounded-xl text-yellow-200 transition-all hover:shadow-lg hover:shadow-yellow-400/10"
            >
              Back
            </button>
            <button
              onClick={handleComplete}
              className="flex-1 py-3 px-6 bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 rounded-xl text-black font-semibold transition-all shadow-lg shadow-yellow-400/30 hover:shadow-yellow-400/40"
            >
              Continue to Meditation
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default EmotionalCheckIn; 