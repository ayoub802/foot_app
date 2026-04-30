export interface Pitch {
  id: number;
  name: string;
  image: string;
  images: string[];
  price: number;
  address: string;
  rating: number;
  latitude: number;
  longitude: number;
  description: string;
  type: "5-a-side" | "7-a-side" | "11-a-side";
  surface: "synthetic" | "grass" | "hardcourt";
  availableHours: string[]; // e.g. ['08:00', '09:00', ..., '22:00']
  amenities: string[]; // e.g. ['Lighting', 'Showers']
  phone?: string;
  isAvailable: boolean;
  bookingUrl?: string;
}

export interface Team {
  id: string;
  name: string;
  logo: string;
  shortName: string;
}

export interface Match {
  id: string;
  homeTeam: Team;
  awayTeam: Team;
  date: string;
  time: string;
  stadium: string;
  league: {
    name: string;
    logo: string;
  };
  status: "live" | "upcoming" | "finished";
  score?: {
    home: number;
    away: number;
  };
}

export interface CategoryData {
  id: string;
  name: string;
  icon: any;
  backgroundColor: string;
}

export interface PitchRating {
  score: number;
  reviewCount: number;
}

export interface PitchHours {
  open: string;
  close: string;
  isOpen: boolean;
}

export interface PitchLocation {
  distance: string;
  address: string;
  district: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface PitchAmenities {
  lighting: boolean;
  parking: boolean;
  showers: boolean;
  lockerRoom: boolean;
  cafeteria: boolean;
  equipment: boolean;
}

export interface PitchPricing {
  hourlyRate: number;
  currency: string;
  peakHourRate?: number;
  discountRate?: number;
}

export interface SoccerPitchData {
  id: string;
  name: string;
  image: string;
  rating: PitchRating;
  hours: PitchHours;
  location: PitchLocation;
  pitchType: "Natural" | "Artificial" | "Hybrid";
  pitchSize: "5v5" | "7v7" | "11v11";
  pricing: PitchPricing;
  amenities: PitchAmenities;
  description?: string;
  isAvailable: boolean;
  nextAvailableSlot?: string;
}

export interface BookingSlot {
  id: string;
  time: string;
  duration: number; // in hours
  price: number;
  isAvailable: boolean;
  isPeakHour: boolean;
}

export interface PitchBooking {
  id: string;
  pitchId: string;
  userId: string;
  date: string;
  timeSlot: BookingSlot;
  totalPrice: number;
  status: "pending" | "confirmed" | "cancelled" | "completed";
  paymentStatus: "pending" | "paid" | "failed";
}

export type Leader = {
  id: number;
  name: string;
  image: string;
  score: number;
  rank: number;
  trend: "up" | "down" | "same";
  muted?: boolean;
  position: string;
};
