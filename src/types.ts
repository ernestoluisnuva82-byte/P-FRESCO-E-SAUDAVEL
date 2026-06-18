export interface Testimonial {
  id: string;
  name: string;
  age: number;
  location: string;
  avatarUrl?: string;
  rating: number; // 1-5 stars
  text: string;
  durationOfProblem: string; // e.g., "7 anos sofrendo com chulé"
  highlight: string; // Single punchy phrase
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon reference
}

export interface Step {
  number: number;
  title: string;
  duration: string;
  description: string;
  impact: string;
}

export interface Bonus {
  title: string;
  originalPrice: number;
  description: string;
  iconName: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  text: string;
  options: {
    label: string;
    points: number;
    description: string;
  }[];
}
