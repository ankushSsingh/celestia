import { ZodiacSign, ReadingTopic, TimeFrame, ReadingTier, PricingPlan } from './types';
import { Sparkles, Moon, Sun, Heart, Briefcase, Activity, Eye, Clock, Calendar, Zap } from 'lucide-react';

export const ZODIAC_SIGNS = Object.values(ZodiacSign);
export const TOPICS = Object.values(ReadingTopic);
export const TIMEFRAMES = Object.values(TimeFrame);

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'free',
    name: 'Stardust Snapshot',
    price: '$0',
    description: 'A quick glimpse into your celestial alignment.',
    features: [
      'Basic 2-sentence reading',
      'Single topic focus',
      'Present moment energy only',
    ],
    tier: ReadingTier.Free,
  },
  {
    id: 'premium',
    name: 'Nebula Insight',
    price: '$4.99',
    description: 'Deep dive into specific areas of your life.',
    features: [
      'Detailed 3-paragraph reading',
      'Any time frame (Past/Present/Future)',
      'Specific actionable advice',
      'Power Color & Lucky Number',
    ],
    tier: ReadingTier.Premium,
    recommended: true,
  },
  {
    id: 'cosmic',
    name: 'Galactic Chart',
    price: '$14.99',
    description: 'Complete spiritual guidance and forecasting.',
    features: [
      'Comprehensive multi-topic analysis',
      '12-month forecast',
      'Chakra alignment suggestions',
      'Direct questions answered',
    ],
    tier: ReadingTier.Cosmic,
  },
];

export const TOPIC_ICONS = {
  [ReadingTopic.General]: Sun,
  [ReadingTopic.Love]: Heart,
  [ReadingTopic.Career]: Briefcase,
  [ReadingTopic.Health]: Activity,
  [ReadingTopic.Spiritual]: Eye,
};

export const TIMEFRAME_ICONS = {
  [TimeFrame.Past]: Clock,
  [TimeFrame.Present]: Zap,
  [TimeFrame.Future]: Calendar,
};