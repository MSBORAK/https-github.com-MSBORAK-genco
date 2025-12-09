export enum View {
  HOME = 'HOME',
  TRANSPORT = 'TRANSPORT',
  EVENTS = 'EVENTS',
  DISCOUNTS = 'DISCOUNTS',
  MAGAZINE = 'MAGAZINE',
  CHAT = 'CHAT',
  PROFILE = 'PROFILE'
}

export interface WeatherData {
  temp: number;
  condition: string;
  code: number;
}
