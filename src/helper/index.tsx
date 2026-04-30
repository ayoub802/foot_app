import { PEAK_HOURS, PITCH_STATUS } from "@/constant";
import type {
  PitchAmenities,
  PitchHours,
  PitchPricing,
  PitchRating,
  SoccerPitchData,
} from "@/modules/data";

export const getSurfaceColor = (surface: string) => {
  switch (surface) {
    case "grass":
      return "text-green-400";
    case "synthetic":
      return "text-blue-400";
    case "hardcourt":
      return "text-gray-400";
    default:
      return "text-gray-400";
  }
};

// export const formatPrice = (price: number) => {
//   return price === 0 ? "Free" : `${price} MAD`;
// };

export const getTypeIcon = (type: string) => {
  switch (type) {
    case "5-a-side":
      return "5v5";
    case "7-a-side":
      return "7v7";
    case "11-a-side":
      return "11v11";
    default:
      return type;
  }
};

export const COLORS = {
  primary: "#e9fb65",
  secondary: "#00c851",
  background: {
    card: "#28292960",
    badge: "#ffffff10",
    success: "#00c85120",
    warning: "#ffbb3320",
  },
  border: {
    card: "#282929",
    separator: "#333431",
    success: "#00c851",
    warning: "#ffbb33",
  },
  text: {
    primary: "#ffffff",
    secondary: "#aaa",
    accent: "#e9fb65",
    success: "#00c851",
    warning: "#ffbb33",
    error: "#ff4444",
  },
  rating: {
    star: "#fbbf24",
  },
} as const;

export const formatRating = (rating: PitchRating): string => {
  return `${rating.score} (${rating.reviewCount})`;
};

export const formatBusinessHours = (hours: PitchHours): string => {
  return `${hours.open} - ${hours.close}`;
};

export const getPitchStatus = (pitch: SoccerPitchData): string => {
  if (!pitch.hours.isOpen) return PITCH_STATUS.CLOSED;
  if (!pitch.isAvailable) return PITCH_STATUS.FULLY_BOOKED;
  return PITCH_STATUS.OPEN;
};

export const getStatusColor = (pitch: SoccerPitchData): string => {
  const status = getPitchStatus(pitch);
  if (status === PITCH_STATUS.OPEN) return COLORS.text.success;
  if (status === PITCH_STATUS.FULLY_BOOKED) return COLORS.text.warning;
  return COLORS.text.secondary;
};

export const formatPrice = (
  price: number,
  currency: string = "MAD"
): string => {
  return `${price} ${currency}/h`;
};

export const isPeakHour = (time: string): boolean => {
  return PEAK_HOURS.includes(time);
};

export const calculateBookingPrice = (
  pricing: PitchPricing,
  time: string,
  duration: number = 1
): number => {
  const rate =
    isPeakHour(time) && pricing.peakHourRate
      ? pricing.peakHourRate
      : pricing.hourlyRate;
  return rate * duration;
};

// Type guards
export const isValidPitchRating = (rating: any): rating is PitchRating => {
  return (
    typeof rating === "object" &&
    typeof rating.score === "number" &&
    typeof rating.reviewCount === "number" &&
    rating.score >= 0 &&
    rating.score <= 5
  );
};

export const isValidSoccerPitchData = (data: any): data is SoccerPitchData => {
  return (
    typeof data === "object" &&
    typeof data.id === "string" &&
    typeof data.name === "string" &&
    typeof data.image === "string" &&
    isValidPitchRating(data.rating) &&
    typeof data.hours === "object" &&
    typeof data.location === "object" &&
    typeof data.pricing === "object"
  );
};

export const getAmenityIcon = (amenity: keyof PitchAmenities): string => {
  const icons = {
    lighting: "💡",
    parking: "🅿️",
    showers: "🚿",
    lockerRoom: "🔒",
    cafeteria: "☕",
    equipment: "⚽",
  };
  return icons[amenity] || "";
};

export const getAmenityLabel = (amenity: keyof PitchAmenities): string => {
  const labels = {
    lighting: "Lighting",
    parking: "Parking",
    showers: "Showers",
    lockerRoom: "Locker Room",
    cafeteria: "Cafeteria",
    equipment: "Equipment",
  };
  return labels[amenity] || "";
};
