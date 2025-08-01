import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Calendar, Heart, Brain, Lightbulb, BarChart3 } from 'lucide-react';

interface MoodTrend {
  date: string;
  dominantEmotion: string;
  averageIntensity: number;
  sessionCount: number;
}

interface EmotionalPattern {
  emotion: string;
  frequency: number;
}

interface EmotionalInsight {
  id: string;
  date: string;
  preSession: {
    primary: string;
    intensity: number;
    timestamp: string;
  };
  postSession?: {
    primary: string;
    intensity: number;
    timestamp: string;
  };
  reflection?: string;
}

interface MoodDashboardProps {
  insights: EmotionalInsight[];
  trends: MoodTrend[];
  patterns: EmotionalPattern[];
}

const emotionColors: { [key: string]: string } = {
  'Joy': 'bg-yellow-400',
  'Peace': 'bg-indigo-400',
  'Gratitude': 'bg-green-400',
  'Clarity': 'bg-blue-400',
  'Love': 'bg-pink-400',
  'Neutral': 'bg-gray-400',
  'Sadness': 'bg-blue-500',
  'Anxiety': 'bg-orange-400',
  'Anger': 'bg-red-400',
  'Confusion': 'bg-purple-400',
};

const MoodDashboard: React.FC<MoodDashboardProps> = ({ insights, trends, patterns }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState(7); // days

  const recentInsights = useMemo(() => {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - selectedTimeframe);
    
    return insights.filter(insight => {
      const insightDate = new Date(insight.preSession.timestamp);
      return insightDate >= cutoffDate;
    });
  }, [insights, selectedTimeframe]);

  const getEmotionalShifts = () => {
    return recentInsights
      .filter(insight => insight.postSession)
      .map(insight => ({
        date: new Date(insight.preSession.timestamp).toLocaleDateString(),
        pre: insight.preSession,
        post: insight.postSession!,
        shift: insight.postSession!.intensity - insight.preSession.intensity
      }));
  };

  const getInsightfulMeditations = () => {
    return recentInsights
      .filter(insight => insight.reflection && insight.reflection.length > 50)
      .sort((a, b) => new Date(b.preSession.timestamp).getTime() - new Date(a.preSession.timestamp).getTime())
      .slice(0, 3);
  };

  const averageIntensityChange = useMemo(() => {
    const shifts = getEmotionalShifts();
    if (shifts.length === 0) return 0;
    const totalShift = shifts.reduce((sum, shift) => sum + shift.shift, 0);
    return Math.round((totalShift / shifts.length) * 10) / 10;
  }, [recentInsights]);

  const getMostFrequentEmotion = () => {
    if (patterns.length === 0) return null;
    return patterns[0];
  };

  const getProgressInsights = () => {
    const insights = [];
    
    if (averageIntensityChange > 0.5) {
      insights.push({
        type: 'positive',
        message: `Your meditation practice is helping! On average, you feel ${averageIntensityChange} points better after sessions.`,
        icon: TrendingUp
      });
    }
    
    const mostFrequent = getMostFrequentEmotion();
    if (mostFrequent) {
      insights.push({
        type: 'pattern',
        message: `You most often start sessions feeling ${mostFrequent.emotion.toLowerCase()}. Consider exploring what triggers this emotion.`,
        icon: Brain
      });
    }
    
    if (recentInsights.length >= 5) {
      insights.push({
        type: 'consistency',
        message: `Great consistency! You've completed ${recentInsights.length} meditation${recentInsights.length > 1 ? 's' : ''} in the last ${selectedTimeframe} days.`,
        icon: Calendar
      });
    }
    
    return insights;
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full max-w-6xl mx-auto space-y-8"
    >
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <BarChart3 className="w-8 h-8 text-emerald-400 mr-3" />
          <Heart className="w-8 h-8 text-rose-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Your Emotional Journey</h2>
        <p className="text-white/70">Insights from your meditation practice</p>
      </div>

      {/* Timeframe Selector */}
      <div className="flex justify-center mb-8">
        <div className="flex bg-white/5 rounded-2xl p-2">
          {[7, 14, 30].map((days) => (
            <button
              key={days}
              onClick={() => setSelectedTimeframe(days)}
              className={`px-6 py-2 rounded-xl transition-all ${
                selectedTimeframe === days
                  ? 'bg-white/20 text-white'
                  : 'text-white/70 hover:text-white hover:bg-white/10'
              }`}
            >
              {days} days
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center mb-4">
            <TrendingUp className="w-6 h-6 text-emerald-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Average Progress</h3>
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {averageIntensityChange > 0 ? '+' : ''}{averageIntensityChange}
          </div>
          <p className="text-white/60 text-sm">
            Points of emotional shift per meditation
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center mb-4">
            <Calendar className="w-6 h-6 text-blue-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Sessions</h3>
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {recentInsights.length}
          </div>
          <p className="text-white/60 text-sm">
            Meditations in last {selectedTimeframe} days
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
        >
          <div className="flex items-center mb-4">
            <Heart className="w-6 h-6 text-rose-400 mr-3" />
            <h3 className="text-lg font-semibold text-white">Most Frequent</h3>
          </div>
          <div className="text-2xl font-bold text-white mb-2">
            {getMostFrequentEmotion()?.emotion || 'No data'}
          </div>
          <p className="text-white/60 text-sm">
            Starting emotion
          </p>
        </motion.div>
      </div>

      {/* Emotional Patterns */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
      >
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <Brain className="w-6 h-6 text-purple-400 mr-3" />
          Emotional Patterns
        </h3>
        
        {patterns.length > 0 ? (
          <div className="space-y-4">
            {patterns.slice(0, 5).map((pattern, index) => (
              <div key={pattern.emotion} className="flex items-center">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white font-medium">{pattern.emotion}</span>
                    <span className="text-white/60 text-sm">{pattern.frequency} times</span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${emotionColors[pattern.emotion] || 'bg-gray-400'}`}
                      style={{
                        width: `${(pattern.frequency / patterns[0].frequency) * 100}%`
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-white/60">Start meditating to see your emotional patterns!</p>
        )}
      </motion.div>

      {/* Progress Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
      >
        <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
          <Lightbulb className="w-6 h-6 text-yellow-400 mr-3" />
          Insights & Progress
        </h3>
        
        <div className="space-y-4">
          {getProgressInsights().map((insight, index) => {
            const IconComponent = insight.icon;
            return (
              <div key={index} className="flex items-start space-x-4 p-4 bg-white/5 rounded-xl">
                <IconComponent className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0" />
                <p className="text-white/90">{insight.message}</p>
              </div>
            );
          })}
          
          {getProgressInsights().length === 0 && (
            <p className="text-white/60">Keep practicing to unlock personalized insights!</p>
          )}
        </div>
      </motion.div>

      {/* Recent Meaningful Sessions */}
      {getInsightfulMeditations().length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10"
        >
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
            <Heart className="w-6 h-6 text-rose-400 mr-3" />
            Recent Reflections
          </h3>
          
          <div className="space-y-6">
            {getInsightfulMeditations().map((insight) => (
              <div key={insight.id} className="p-4 bg-white/5 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-white/60 text-sm">
                    {new Date(insight.preSession.timestamp).toLocaleDateString()}
                  </span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-white/70">
                      {insight.preSession.primary}
                    </span>
                    {insight.postSession && (
                      <>
                        <span className="text-white/40">→</span>
                        <span className="text-sm text-white/70">
                          {insight.postSession.primary}
                        </span>
                      </>
                    )}
                  </div>
                </div>
                <p className="text-white/80 text-sm italic">
                  "{insight.reflection?.substring(0, 150)}..."
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default MoodDashboard; 