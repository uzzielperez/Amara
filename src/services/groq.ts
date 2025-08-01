import { Meditation } from '../store/meditationStore';

interface GroqResponse {
  text: string;
}

export interface EmotionalContext {
  primary: string;
  intensity: number;
  notes?: string;
  bodyArea?: string;
}

// Enhanced meditation templates for emotional processing
interface MeditationTemplate {
  opening: string;
  bodyWork: string;
  integration: string;
  closing: string;
}

const getEmotionalMeditationTemplate = (emotion: string, intensity: number, bodyArea?: string): MeditationTemplate => {
  const baseTemplates: { [key: string]: MeditationTemplate } = {
    'Joy': {
      opening: `Allow yourself to fully embrace this beautiful feeling of joy within you. Notice how it feels to experience this lightness and warmth.`,
      bodyWork: bodyArea ? `Feel how this joy manifests in your ${bodyArea.toLowerCase()}. Breathe into this area and let the joy expand.` : `Notice where this joy lives in your body - perhaps a warmth in your chest, a lightness in your shoulders, or a smile in your heart.`,
      integration: `This joy is a gift. It's showing you what's possible, what you're capable of creating. Let it teach you about your own capacity for happiness.`,
      closing: `As you carry this joy forward, remember that it's always available to you. You are worthy of this feeling, and it will return to you again and again.`
    },
    'Sadness': {
      opening: `Your sadness is welcome here. It's a sign of your deep capacity to love and care. Let's honor this feeling with compassion.`,
      bodyWork: bodyArea ? `Notice how the sadness feels in your ${bodyArea.toLowerCase()}. Breathe gently into this space, offering it kindness.` : `Where does this sadness live in your body? Perhaps a heaviness in your chest, a tightness in your throat, or a weight in your belly. Breathe into wherever you feel it most.`,
      integration: `Sadness is not your enemy - it's a teacher. It shows you what matters to you, what you've loved. Let it flow through you without resistance.`,
      closing: `Your sadness is temporary, like clouds passing through the sky. Beneath it, your essential wholeness remains untouched and radiant.`
    },
    'Anger': {
      opening: `Your anger is information. It's telling you something important about your boundaries, your values, your needs. Let's listen to what it has to say.`,
      bodyWork: bodyArea ? `Feel the energy of anger in your ${bodyArea.toLowerCase()}. Breathe with it, not to suppress it, but to understand it.` : `Notice where anger shows up in your body - the heat, the tension, the energy. This is your life force speaking to you.`,
      integration: `Anger often masks other feelings - hurt, fear, disappointment. What might be underneath? Can you speak to that deeper part with compassion?`,
      closing: `Your anger has given you important information. As you breathe, feel how you can channel this energy toward positive change and healthy boundaries.`
    },
    'Anxiety': {
      opening: `Your nervous system is trying to protect you. Let's acknowledge this protective impulse while also finding your center of calm.`,
      bodyWork: bodyArea ? `Notice the anxiety in your ${bodyArea.toLowerCase()}. Breathe slowly and deeply, sending calm to this area.` : `Where do you feel the anxiety in your body? Perhaps a flutter in your chest, tension in your shoulders, or butterflies in your stomach. Breathe gently into these areas.`,
      integration: `Anxiety often arises when we're focused on future possibilities. Can you gently return to this present moment, where you are safe right now?`,
      closing: `You have survived every anxious moment before this one. Your strength is deeper than your worry. Trust in your resilience.`
    },
    'Peace': {
      opening: `This sense of peace is your natural state. Let's rest deeply in this feeling and let it nourish every part of you.`,
      bodyWork: bodyArea ? `Feel how peace expresses itself in your ${bodyArea.toLowerCase()}. Let this calm energy expand throughout your entire being.` : `Notice how peace feels in your body - the softness, the stillness, the ease. Let it spread through every cell.`,
      integration: `This peace isn't dependent on external circumstances - it's your birthright. You can access it anytime through your breath and awareness.`,
      closing: `Remember this feeling of peace. It's always available to you, just a few conscious breaths away. You are inherently whole and complete.`
    },
    'Neutral': {
      opening: `In this balanced state, you have the opportunity to simply be with yourself without needing to change anything. This is a gift.`,
      bodyWork: bodyArea ? `Notice the equilibrium in your ${bodyArea.toLowerCase()}. This neutral state is actually quite profound - you're not pulled in any direction.` : `Feel the balance in your body - no strong pulls or pushes, just a gentle awareness of being present.`,
      integration: `From this neutral place, you can observe your thoughts and feelings without being overwhelmed by them. This is the ground of wisdom.`,
      closing: `This balanced awareness is a powerful foundation. From here, you can respond to life rather than react. Trust in this centered presence.`
    }
  };

  return baseTemplates[emotion] || baseTemplates['Neutral'];
};

// Generate meditation based on emotional state and user prompt
export const generateMeditation = async (
  prompt: string, 
  duration: number, 
  emotionalContext?: EmotionalContext
): Promise<string> => {
  try {
    console.log(`Generating meditation for prompt: ${prompt}, duration: ${duration} minutes`);
    if (emotionalContext) {
      console.log(`Emotional context: ${emotionalContext.primary} (${emotionalContext.intensity}/10)`);
    }
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (emotionalContext) {
      const template = getEmotionalMeditationTemplate(
        emotionalContext.primary, 
        emotionalContext.intensity, 
        emotionalContext.bodyArea
      );
      
      const intensityAdjustment = emotionalContext.intensity > 7 
        ? "Take your time with this - strong emotions need space and patience." 
        : emotionalContext.intensity < 4 
        ? "Even gentle feelings carry wisdom. Let's explore this with curiosity." 
        : "This feeling has something to teach you. Let's listen with an open heart.";

      // Create a personalized meditation combining the user's intention with emotional processing
      return `
Take a comfortable position and close your eyes. Let your breath find its natural rhythm.

${template.opening}

${intensityAdjustment}

Now, let's also hold your intention: "${prompt}"

${template.bodyWork}

As you breathe with both your feeling and your intention, notice how they might be connected. Sometimes our emotions point us toward what we truly need or want.

${template.integration}

Now, bringing your intention into this space: How might honoring this feeling support your desire to ${prompt.toLowerCase()}?

Perhaps this emotion is preparing you, teaching you, or clearing space for what you're calling in.

${template.closing}

Take three deep breaths, wiggling your fingers and toes, and when you're ready, gently open your eyes.

You are exactly where you need to be on your journey.
      `;
    } else {
      // Fallback to manifestation-focused meditation if no emotional context
      return `
Close your eyes and take a deep breath. Feel the air filling your lungs.

Now, let's focus on your intention to ${prompt}.

Visualize yourself already having achieved this desire. How does it feel? What does it look like?

The universe is abundant and supports your dreams. Every cell in your body is aligned with this intention.

As you breathe, feel the energy of manifestation flowing through you.

You are deserving of this manifestation. You are worthy of your desires.

See it clearly in your mind's eye. Feel the emotions of having already received what you desire.

Trust in the process. Trust in the timing of the universe.

Your manifestation is on its way to you now. It is already yours.

Take another deep breath and feel gratitude for what is coming to you.

You are a powerful creator. Your thoughts become things.

When you're ready, slowly open your eyes, carrying this energy of manifestation with you throughout your day.
      `;
    }
  } catch (error) {
    console.error('Error generating meditation:', error);
    throw new Error('Failed to generate meditation');
  }
};

// Enhanced meditation categories for different emotional needs
export const getMeditationCategories = () => {
  return [
    {
      name: "Emotional Processing",
      description: "Work with current emotions with compassion",
      keywords: ["feelings", "emotions", "processing", "healing"],
      suggestedDuration: [10, 15, 20]
    },
    {
      name: "Inner Child Healing",
      description: "Connect with and heal your younger self",
      keywords: ["inner child", "childhood", "healing", "nurturing"],
      suggestedDuration: [15, 20, 25]
    },
    {
      name: "Shadow Work",
      description: "Explore and integrate hidden aspects of yourself",
      keywords: ["shadow", "integration", "wholeness", "acceptance"],
      suggestedDuration: [20, 25, 30]
    },
    {
      name: "Forgiveness & Compassion",
      description: "Cultivate forgiveness for self and others",
      keywords: ["forgiveness", "compassion", "letting go", "healing"],
      suggestedDuration: [10, 15, 20]
    },
    {
      name: "Body Awareness",
      description: "Connect with wisdom held in the body",
      keywords: ["body", "somatic", "awareness", "embodiment"],
      suggestedDuration: [10, 15, 20]
    },
    {
      name: "Manifestation",
      description: "Align with your desires and dreams",
      keywords: ["manifestation", "abundance", "creation", "intention"],
      suggestedDuration: [10, 15, 20]
    }
  ];
};

export const createMeditationObject = (
  prompt: string, 
  text: string, 
  duration: number,
  emotionalContext?: EmotionalContext
): Meditation => {
  return {
    id: Date.now().toString(),
    prompt,
    text,
    date: new Date().toLocaleDateString(),
    duration,
    // Add emotional context as metadata if provided
    ...(emotionalContext && { 
      metadata: { 
        emotionalContext,
        category: inferCategoryFromEmotion(emotionalContext.primary)
      } 
    })
  };
};

const inferCategoryFromEmotion = (emotion: string): string => {
  const categoryMap: { [key: string]: string } = {
    'Joy': 'Manifestation',
    'Sadness': 'Emotional Processing',
    'Anger': 'Emotional Processing',
    'Anxiety': 'Body Awareness',
    'Peace': 'Body Awareness',
    'Neutral': 'Emotional Processing'
  };
  
  return categoryMap[emotion] || 'Emotional Processing';
};