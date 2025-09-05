export interface User {
  fid: string;
  createdAt: string;
  subscriptionStatus: 'free' | 'premium';
}

export interface Dream {
  dreamId: string;
  userId: string;
  timestamp: string;
  rawText: string;
  interpretedText?: string;
  emotions: string[];
  tags: string[];
  linkedEvents: string[];
}

export interface DreamPattern {
  theme: string;
  frequency: number;
  lastOccurrence: string;
  relatedEmotions: string[];
}

export interface DreamMetrics {
  totalDreams: number;
  weeklyAverage: number;
  mostCommonTheme: string;
  emotionalTrend: 'positive' | 'negative' | 'neutral';
}
