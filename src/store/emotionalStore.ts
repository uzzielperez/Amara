import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface EmotionalState {
  primary: string;
  intensity: number;
  notes?: string;
  bodyArea?: string;
  timestamp: string;
}

export interface EmotionalInsight {
  id: string;
  date: string;
  preSession: EmotionalState;
  postSession?: EmotionalState;
  reflection?: string;
  meditationId?: string;
  patterns?: string[];
}

export interface MoodTrend {
  date: string;
  dominantEmotion: string;
  averageIntensity: number;
  sessionCount: number;
}

interface EmotionalStoreState {
  insights: EmotionalInsight[];
  currentPreSession: EmotionalState | null;
  
  // Actions
  recordPreSession: (emotional: EmotionalState) => string;
  recordPostSession: (insightId: string, emotional: EmotionalState, reflection?: string) => void;
  addInsight: (insight: EmotionalInsight) => void;
  getInsightById: (id: string) => EmotionalInsight | undefined;
  getRecentInsights: (days: number) => EmotionalInsight[];
  getMoodTrends: (days: number) => MoodTrend[];
  getEmotionalPatterns: () => { emotion: string; frequency: number }[];
  clearCurrentPreSession: () => void;
}

export const useEmotionalStore = create<EmotionalStoreState>()(
  persist(
    (set, get) => ({
      insights: [],
      currentPreSession: null,

      recordPreSession: (emotional: EmotionalState) => {
        const insightId = Date.now().toString();
        const newInsight: EmotionalInsight = {
          id: insightId,
          date: new Date().toLocaleDateString(),
          preSession: emotional,
        };

        set((state) => ({
          insights: [newInsight, ...state.insights],
          currentPreSession: emotional,
        }));

        return insightId;
      },

      recordPostSession: (insightId: string, emotional: EmotionalState, reflection?: string) => {
        set((state) => ({
          insights: state.insights.map((insight) =>
            insight.id === insightId
              ? { ...insight, postSession: emotional, reflection }
              : insight
          ),
          currentPreSession: null,
        }));
      },

      addInsight: (insight: EmotionalInsight) => {
        set((state) => ({
          insights: [insight, ...state.insights],
        }));
      },

      getInsightById: (id: string) => {
        return get().insights.find((insight) => insight.id === id);
      },

      getRecentInsights: (days: number) => {
        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - days);
        
        return get().insights.filter((insight) => {
          const insightDate = new Date(insight.preSession.timestamp);
          return insightDate >= cutoffDate;
        });
      },

      getMoodTrends: (days: number) => {
        const recentInsights = get().getRecentInsights(days);
        const trends: { [date: string]: { emotions: string[]; intensities: number[]; count: number } } = {};

        recentInsights.forEach((insight) => {
          const date = insight.date;
          if (!trends[date]) {
            trends[date] = { emotions: [], intensities: [], count: 0 };
          }
          trends[date].emotions.push(insight.preSession.primary);
          trends[date].intensities.push(insight.preSession.intensity);
          trends[date].count++;
        });

        return Object.entries(trends).map(([date, data]) => {
          const emotionCounts: { [emotion: string]: number } = {};
          data.emotions.forEach((emotion) => {
            emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
          });

          const dominantEmotion = Object.entries(emotionCounts).reduce((a, b) =>
            emotionCounts[a[0]] > emotionCounts[b[0]] ? a : b
          )[0];

          const averageIntensity = data.intensities.reduce((sum, intensity) => sum + intensity, 0) / data.intensities.length;

          return {
            date,
            dominantEmotion,
            averageIntensity: Math.round(averageIntensity * 10) / 10,
            sessionCount: data.count,
          };
        }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      },

      getEmotionalPatterns: () => {
        const insights = get().insights;
        const emotionCounts: { [emotion: string]: number } = {};

        insights.forEach((insight) => {
          const emotion = insight.preSession.primary;
          emotionCounts[emotion] = (emotionCounts[emotion] || 0) + 1;
        });

        return Object.entries(emotionCounts)
          .map(([emotion, frequency]) => ({ emotion, frequency }))
          .sort((a, b) => b.frequency - a.frequency);
      },

      clearCurrentPreSession: () => {
        set({ currentPreSession: null });
      },
    }),
    {
      name: 'amara-emotional-store',
      partialize: (state) => ({ insights: state.insights }),
    }
  )
); 