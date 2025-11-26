export type PlanDuration = '1 Week' | '1 Month' | '1 Year';
export type CalorieTarget = 500 | 1500 | 3000;

export interface DietPlan {
  id: string;
  duration: PlanDuration;
  calories: CalorieTarget;
  title: string;
  description: string;
  features: string[];
  price: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  role: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}