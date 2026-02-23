
export type IndianState = string;

export interface TripDetails {
  state: IndianState | '';
  duration: number;
  people: number;
  budget: number;
  arrivalCity: string;
  arrivalTime: string;
}

export interface PreferenceTag {
  id: string;
  label: string;
  category: 'accommodation' | 'food' | 'vibe' | 'amenity';
}

export enum AgentStatus {
  IDLE = 'IDLE',
  THINKING = 'THINKING',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

export interface AgentData {
  id: string;
  name: string;
  role: string;
  status: AgentStatus;
  output: string[];
  details?: Record<string, any>;
}

export enum VerificationLevel {
  CONFIRMED = 'CONFIRMED',
  LIKELY = 'LIKELY',
  UNAVAILABLE = 'UNAVAILABLE'
}

export interface NicheRequirement {
  requirement: string;
  status: VerificationLevel;
  note: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
  isRestDay: boolean;
  reasoning: string;
}

export interface PlanResult {
  stayType: string;
  areas: string[];
  budgetBreakdown: { category: string; amount: number }[];
  feasibilityScore: number;
  assumptions: string[];
  nicheRequirements: NicheRequirement[];
  dayWiseItinerary: ItineraryDay[];
  routeSequence: string[];
}

export interface StayPreferences {
  type: 'Hotel' | 'Resort' | 'Homestay';
  budgetPerNight: number;
  tags: string[];
  specialRequests: string;
}

export interface FoodPreferences {
  dietary: 'Vegetarian' | 'Vegan' | 'Non-vegetarian';
  style: 'Local' | 'Fine dining' | 'Street food';
  priority: 'Near hotel' | 'Along travel route' | 'Must meet dietary';
}

export interface MatchedOption {
  name: string;
  type: 'stay' | 'food';
  confidence: VerificationLevel;
  note: string;
  priceTag?: string;
}
