
import { IndianState, PreferenceTag } from './types';

export const INDIAN_STATES: string[] = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal'
];

export const MOCK_TAGS: PreferenceTag[] = [
  { id: '1', label: 'Beach proximity', category: 'accommodation' },
  { id: '2', label: 'Scenic view', category: 'vibe' },
  { id: '3', label: 'Dietary requirement', category: 'food' },
  { id: '4', label: 'Room amenities', category: 'amenity' },
  { id: '5', label: 'Quiet atmosphere', category: 'vibe' },
  { id: '6', label: 'Luxury stay', category: 'accommodation' },
  { id: '7', label: 'Local food access', category: 'food' }
];

export const AGENT_ROLES = {
  PI: 'Preference Interpreter Agent',
  BA: 'Budget Analyst Agent',
  SG: 'Scheduler & Geo Agent',
  DR: 'Data Retrieval Agent (Simulated)'
};
