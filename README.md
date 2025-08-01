# Amara

**Amara** means "Grace" in Sanskrit. This is an app that helps you look deeply into your emotions and thoughts. It is an app that aims to help you feel whole and integrated through compassionate self-awareness and mindful emotional processing.

![Amara App - Grace in Practice](https://images.pexels.com/photos/3560044/pexels-photo-3560044.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2)

## What Makes Amara Different

Amara goes beyond traditional meditation apps by focusing on **emotional integration** and **wholeness**. Rather than bypassing difficult emotions, Amara helps you develop a graceful relationship with all aspects of your inner experience.

### Core Philosophy: Grace Through Integration

- **Honor All Emotions**: Every feeling has wisdom to offer
- **Compassionate Awareness**: Meet yourself with kindness, not judgment  
- **Embodied Wisdom**: Connect with the intelligence of your body
- **Gentle Transformation**: Change happens through acceptance, not force
- **Wholeness**: Integration of all parts of yourself creates inner harmony

## Features

### 🧘‍♀️ Emotionally-Aware Meditations
- Pre-meditation emotional check-ins with body awareness
- AI-generated meditations tailored to your current emotional state
- Multiple meditation categories: Emotional Processing, Inner Child Healing, Shadow Work, Forgiveness & Compassion, Body Awareness, and Manifestation

### 📱 Complete Emotional Journey Tracking
- **Emotional Check-ins**: Identify current feelings, intensity, and body sensations
- **Post-Meditation Journaling**: Reflect on shifts, insights, and gratitude
- **Mood Dashboard**: Track emotional patterns and progress over time
- **Personalized Insights**: Understand your emotional patterns and growth

### 🎵 Immersive Experience
- Background music with volume control
- Text-to-speech narration using Eleven Labs (multiple soothing voices)
- Beautiful animations with Framer Motion
- Fully responsive design

### 💳 Premium Features
- Secure payments with Stripe
- Download meditations for offline use
- Advanced emotional analytics
- Personalized meditation recommendations

## Getting Started

### Prerequisites

- Node.js 18.0.0 or higher
- A [Groq API](https://console.groq.com) account and API key
- An [Eleven Labs](https://elevenlabs.io) account and API key
- A [Stripe](https://stripe.com) account and API keys
- A [Supabase](https://supabase.com) account for database storage

### Environment Variables

Copy `.env.example` to `.env` and add your actual API keys:

```bash
cp .env.example .env
```

Then edit `.env` with your actual API keys from:
- [Groq Console](https://console.groq.com) for AI meditation generation
- [Eleven Labs](https://elevenlabs.io) for text-to-speech
- [Stripe Dashboard](https://dashboard.stripe.com) for payments
- [Supabase Dashboard](https://supabase.com) for database

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## The Amara Experience

### 1. Check In With Grace
Before each meditation, Amara invites you to:
- Identify your current emotional state
- Notice where you feel it in your body
- Rate the intensity of your experience
- Add any additional context or notes

### 2. Receive Tailored Guidance
Based on your emotional state, Amara creates meditations that:
- Honor your current feeling without trying to change it
- Provide specific guidance for your emotional state
- Integrate your meditation intention with emotional processing
- Adapt to the intensity of your experience

### 3. Reflect and Integrate
After meditation, engage in:
- Post-session emotional check-in
- Structured journaling prompts
- Insight capture and pattern recognition
- Gratitude practice

### 4. Track Your Journey
View your emotional patterns through:
- Weekly, monthly, and long-term trends
- Progress insights and recommendations
- Most meaningful meditation reflections
- Celebration of your growth

## Meditation Categories

- **Emotional Processing**: Work with current emotions with compassion
- **Inner Child Healing**: Connect with and heal your younger self
- **Shadow Work**: Explore and integrate hidden aspects of yourself
- **Forgiveness & Compassion**: Cultivate forgiveness for self and others
- **Body Awareness**: Connect with wisdom held in the body
- **Manifestation**: Align with your desires and dreams

## Deployment

This app can be deployed to Netlify with a single click:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/yourusername/amara)

### Manual Deployment

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy the `dist` folder to your hosting provider

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Framer Motion
- **State Management**: Zustand with persistence
- **Audio**: Howler.js for music and meditation playback
- **AI**: Groq API for meditation generation
- **Voice**: Eleven Labs for text-to-speech
- **Icons**: Lucide Icons
- **Build Tool**: Vite
- **Payments**: Stripe
- **Database**: Supabase

## Local Development

```bash
npm run dev
# in another terminal
npx ts-node --project tsconfig.json -r tsconfig-paths/register server/index.ts
```

## Philosophy Behind the Code

Amara's codebase reflects its core philosophy:

- **Compassionate UX**: Every interaction is designed to be gentle and non-judgmental
- **Emotional Intelligence**: Components adapt to emotional states and provide appropriate responses
- **Holistic Tracking**: Data collection focuses on growth and patterns, not performance metrics
- **Accessibility**: Designed to be usable regardless of meditation experience or emotional state

## Contributing

We welcome contributions that align with Amara's mission of helping people develop a graceful relationship with their emotions. Please ensure any additions:

- Maintain the compassionate tone and approach
- Support emotional integration rather than bypassing
- Are backed by trauma-informed and mindfulness best practices
- Include accessible design considerations

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support & Community

For support, email support@amara.app or open an issue in the repository.

Remember: You are worthy of grace, wholeness, and compassionate self-awareness. Every emotion you feel is valid and has something to teach you. 🌸

---

*"Amara" - Sanskrit for "Grace" - because true transformation happens not through force, but through the gentle acceptance of what is.*
