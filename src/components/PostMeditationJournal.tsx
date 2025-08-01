import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Heart, Lightbulb, ArrowRight, Save, X } from 'lucide-react';
import { EmotionalState } from './EmotionalCheckIn';

interface PostMeditationJournalProps {
  meditationPrompt: string;
  preSessionEmotion: EmotionalState;
  onComplete: (journalEntry: JournalEntry) => void;
  onSkip: () => void;
}

export interface JournalEntry {
  postSessionEmotion: EmotionalState;
  reflections: {
    whatCameUp: string;
    shifts: string;
    insights: string;
    gratitude: string;
  };
  overallExperience: number; // 1-10 rating
  wouldRecommend: boolean;
  timestamp: string;
}

const emotions = [
  { name: 'Joy', color: 'text-yellow-400' },
  { name: 'Peace', color: 'text-indigo-400' },
  { name: 'Gratitude', color: 'text-green-400' },
  { name: 'Clarity', color: 'text-blue-400' },
  { name: 'Love', color: 'text-pink-400' },
  { name: 'Neutral', color: 'text-gray-400' },
  { name: 'Sadness', color: 'text-blue-500' },
  { name: 'Anxiety', color: 'text-orange-400' },
  { name: 'Confusion', color: 'text-purple-400' },
];

const PostMeditationJournal: React.FC<PostMeditationJournalProps> = ({
  meditationPrompt,
  preSessionEmotion,
  onComplete,
  onSkip
}) => {
  const [step, setStep] = useState(1);
  const [postEmotion, setPostEmotion] = useState('');
  const [postIntensity, setPostIntensity] = useState(5);
  const [reflections, setReflections] = useState({
    whatCameUp: '',
    shifts: '',
    insights: '',
    gratitude: ''
  });
  const [experienceRating, setExperienceRating] = useState(7);
  const [wouldRecommend, setWouldRecommend] = useState(true);

  const handleReflectionChange = (field: keyof typeof reflections, value: string) => {
    setReflections(prev => ({ ...prev, [field]: value }));
  };

  const handleComplete = () => {
    const journalEntry: JournalEntry = {
      postSessionEmotion: {
        primary: postEmotion,
        intensity: postIntensity,
        timestamp: new Date().toISOString()
      },
      reflections,
      overallExperience: experienceRating,
      wouldRecommend,
      timestamp: new Date().toISOString()
    };
    onComplete(journalEntry);
  };

  const getEmotionalShift = () => {
    if (!postEmotion) return '';
    if (preSessionEmotion.primary === postEmotion) {
      const intensityDiff = postIntensity - preSessionEmotion.intensity;
      if (intensityDiff > 1) return 'intensified';
      if (intensityDiff < -1) return 'softened';
      return 'remained stable';
    }
    return 'shifted';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-3xl mx-auto bg-black/60 backdrop-blur-lg rounded-3xl p-8 border border-yellow-400/20 shadow-2xl shadow-yellow-400/10"
      style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(20, 20, 20, 0.9) 100%)',
      }}
    >
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8 text-yellow-400 mr-3" />
          <Heart className="w-8 h-8 text-yellow-300" />
        </div>
        <h2 className="text-3xl font-bold text-yellow-300 mb-2">
          Reflect with Grace
        </h2>
        <p className="text-yellow-100/80">
          Take a moment to honor your meditation experience and capture any insights.
        </p>
      </div>

      {step === 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-6"
        >
          <div className="text-center mb-8">
            <h3 className="text-xl text-yellow-100 mb-4">How are you feeling now?</h3>
            <div className="bg-black/40 rounded-2xl p-4 mb-6 border border-yellow-400/20">
              <p className="text-yellow-200/70 text-sm mb-2">Before meditation:</p>
              <p className="text-yellow-100 font-semibold">
                {preSessionEmotion.primary} ({preSessionEmotion.intensity}/10)
              </p>
            </div>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-3 gap-3">
            {emotions.map((emotion) => (
              <motion.button
                key={emotion.name}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setPostEmotion(emotion.name)}
                className={`p-4 rounded-2xl border transition-all ${
                  postEmotion === emotion.name
                    ? 'bg-white/20 border-white/30'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <h4 className={`font-semibold ${emotion.color}`}>{emotion.name}</h4>
              </motion.button>
            ))}
          </div>

          {postEmotion && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 mt-8"
            >
              <label className="block text-white/90 font-medium">
                Intensity: ({postIntensity}/10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={postIntensity}
                onChange={(e) => setPostIntensity(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
              
              {getEmotionalShift() && (
                <div className="bg-white/5 rounded-xl p-4 mt-4">
                  <p className="text-white/70 text-sm">
                    Your emotion has <span className="text-emerald-400 font-semibold">{getEmotionalShift()}</span> during this meditation.
                  </p>
                </div>
              )}

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 rounded-xl text-white font-semibold transition-all"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          <div className="flex justify-center mt-8">
            <button
              onClick={onSkip}
              className="text-white/60 hover:text-white/80 transition-colors"
            >
              Skip journaling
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
            <h3 className="text-xl text-white/90 mb-2">
              Reflect on your experience
            </h3>
            <p className="text-white/70">
              What came up for you during this meditation?
            </p>
          </div>

          <div className="space-y-6">
            {/* What came up */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-white/90 font-medium">
                <Heart className="w-5 h-5 text-rose-400" />
                What emotions, thoughts, or sensations came up?
              </label>
              <textarea
                value={reflections.whatCameUp}
                onChange={(e) => handleReflectionChange('whatCameUp', e.target.value)}
                placeholder="I noticed feelings of... thoughts about... sensations in my body..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none h-24"
              />
            </div>

            {/* Shifts noticed */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-white/90 font-medium">
                <ArrowRight className="w-5 h-5 text-blue-400" />
                What shifts did you notice during the meditation?
              </label>
              <textarea
                value={reflections.shifts}
                onChange={(e) => handleReflectionChange('shifts', e.target.value)}
                placeholder="I felt my breathing slow down... my anxiety eased... I gained clarity about..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none h-24"
              />
            </div>

            {/* Insights */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-white/90 font-medium">
                <Lightbulb className="w-5 h-5 text-yellow-400" />
                Any insights or revelations?
              </label>
              <textarea
                value={reflections.insights}
                onChange={(e) => handleReflectionChange('insights', e.target.value)}
                placeholder="I realized that... I understand now that... I want to remember..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none h-24"
              />
            </div>

            {/* Gratitude */}
            <div className="space-y-3">
              <label className="flex items-center gap-2 text-white/90 font-medium">
                <Heart className="w-5 h-5 text-green-400" />
                What are you grateful for right now?
              </label>
              <textarea
                value={reflections.gratitude}
                onChange={(e) => handleReflectionChange('gratitude', e.target.value)}
                placeholder="I'm grateful for this time... for my ability to feel... for..."
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:border-white/30 resize-none h-24"
              />
            </div>

            {/* Experience rating */}
            <div className="space-y-4">
              <label className="block text-white/90 font-medium">
                How was your overall experience? ({experienceRating}/10)
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={experienceRating}
                onChange={(e) => setExperienceRating(Number(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-white/60">
                <span>Challenging</span>
                <span>Transformative</span>
              </div>
            </div>

            {/* Would recommend */}
            <div className="space-y-3">
              <label className="block text-white/90 font-medium">
                Would you like similar meditations in the future?
              </label>
              <div className="flex gap-4">
                <button
                  onClick={() => setWouldRecommend(true)}
                  className={`flex-1 py-3 px-6 rounded-xl transition-all ${
                    wouldRecommend
                      ? 'bg-green-500/30 border-green-400/50 text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                  } border`}
                >
                  Yes, this resonated
                </button>
                <button
                  onClick={() => setWouldRecommend(false)}
                  className={`flex-1 py-3 px-6 rounded-xl transition-all ${
                    !wouldRecommend
                      ? 'bg-red-500/30 border-red-400/50 text-white'
                      : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10'
                  } border`}
                >
                  Not quite right
                </button>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-4 pt-6">
            <button
              onClick={() => setStep(1)}
              className="flex items-center gap-2 py-3 px-6 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white transition-all"
            >
              <X className="w-4 h-4" />
              Back
            </button>
            <button
              onClick={handleComplete}
              className="flex-1 flex items-center justify-center gap-2 py-3 px-6 bg-gradient-to-r from-emerald-500 to-blue-500 hover:from-emerald-600 hover:to-blue-600 rounded-xl text-white font-semibold transition-all"
            >
              <Save className="w-4 h-4" />
              Save Reflection
            </button>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PostMeditationJournal; 