export enum ZodiacSign {
  Aries = 'Aries',
  Taurus = 'Taurus',
  Gemini = 'Gemini',
  Cancer = 'Cancer',
  Leo = 'Leo',
  Virgo = 'Virgo',
  Libra = 'Libra',
  Scorpio = 'Scorpio',
  Sagittarius = 'Sagittarius',
  Capricorn = 'Capricorn',
  Aquarius = 'Aquarius',
  Pisces = 'Pisces',
}

export enum ReadingTopic {
  General = 'General Life',
  Love = 'Love & Relationships',
  Career = 'Career & Wealth',
  Health = 'Wellness & Energy',
  Spiritual = 'Spiritual Growth',
}

export enum TimeFrame {
  Past = 'Past',
  Present = 'Present',
  Future = 'Future',
}

export enum ReadingTier {
  Free = 'Free',
  Premium = 'Premium',
  Cosmic = 'Cosmic',
}

export interface UserInput {
  name: string;
  sign: ZodiacSign;
  topic: ReadingTopic;
  timeFrame: TimeFrame;
  tier: ReadingTier;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  tier: ReadingTier;
  recommended?: boolean;
}