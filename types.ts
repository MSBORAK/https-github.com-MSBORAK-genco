export enum View {
  HOME = 'HOME',
  TRANSPORT = 'TRANSPORT',
  EVENTS = 'EVENTS',
  DISCOUNTS = 'DISCOUNTS',
  MAGAZINE = 'MAGAZINE',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE',
  REWARDS = 'REWARDS'
}

export interface EventItem {
  id: number;
  title: string;
  date: string;
  location: string;
  image: string;
  category: string;
}

export interface DiscountItem {
  id: number;
  brand: string;
  offer: string;
  desc: string;
  color: string[];
  icon: any;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface WeatherData {
  temp: number;
  condition: string;
  code: number;
}