import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { BUTTON_VARIANTS } from "@/constant";
import {
  COLORS,
  formatBusinessHours,
  formatPrice,
  formatRating,
  getAmenityIcon,
  getAmenityLabel,
  getPitchStatus,
  getStatusColor,
} from "@/helper";
import type { SoccerPitchData } from "@/modules/data";
import { MapPin, Users, Clock, Zap } from "lucide-react";
import React from "react";
import { FaStar } from "react-icons/fa6";

// Import your soccer pitch constants and types

interface SoccerPitchCardProps {
  pitch: SoccerPitchData;
  onBookNow?: (pitchId: string) => void;
  onViewDetails?: (pitchId: string) => void;
}

const ListCard: React.FC<SoccerPitchCardProps> = ({
  pitch,
  onBookNow,
  onViewDetails,
}) => {
  const handleBookNow = () => {
    if (onBookNow) {
      onBookNow(pitch.id);
    }
  };

  const handleViewDetails = () => {
    if (onViewDetails) {
      onViewDetails(pitch.id);
    }
  };

  const status = getPitchStatus(pitch);
  const statusColor = getStatusColor(pitch);
  const isBookable = pitch.isAvailable && pitch.hours.isOpen;

  return (
    <div
      className="  rounded-xl  transition-shadow duration-300"
      // style={{
      //   backgroundColor: COLORS.background.card,
      //   borderColor: COLORS.border.card,
      // }}
    >
      <div className="w-full h-56 overflow-hidden relative z-0">
        <img
          src={pitch.image}
          alt={`${pitch.name} - ${pitch.pitchSize} ${pitch.pitchType} pitch`}
          className="w-full h-full object-center object-cover rounded-xl"
        />

        <Badge
          className="absolute top-3 flex items-center py-0 h-8 left-3 z-50 backdrop-blur-md"
          style={{ backgroundColor: COLORS.background.badge }}
        >
          <FaStar
            className="text-xl mr-1"
            style={{ color: COLORS.rating.star }}
          />
          <span className="text-white font-medium">
            {formatRating(pitch.rating)}
          </span>
        </Badge>

        <Badge
          className="absolute top-3 right-3 z-50 backdrop-blur-md"
          style={{ backgroundColor: COLORS.background.badge }}
        >
          <Users size={14} className="mr-1" />
          <span className="text-white text-xs">{pitch.pitchSize}</span>
        </Badge>

        <Badge
          className="absolute bottom-3 right-3 z-50 backdrop-blur-md"
          style={{ backgroundColor: COLORS.background.success }}
        >
          <span className="text-white font-medium">
            {formatPrice(pitch.pricing.hourlyRate, pitch.pricing.currency)}
          </span>
        </Badge>
      </div>

      <div className="p-2.5">
        {/* Pitch Name */}
        <div className="mb-2">
          <h2
            className="text-base font-medium"
            style={{ color: COLORS.text.primary }}
          >
            {pitch.name}
          </h2>
          <div className="flex items-center gap-2 mt-1">
            <Badge
              variant="outline"
              className="text-xs px-2 py-0"
              style={{
                borderColor: COLORS.text.accent,
                color: COLORS.text.accent,
              }}
            >
              {pitch.pitchType}
            </Badge>
            {pitch.amenities.lighting && (
              <div className="flex items-center gap-1">
                <Zap size={12} style={{ color: COLORS.text.accent }} />
                <span className="text-xs" style={{ color: COLORS.text.accent }}>
                  Floodlit
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 mb-3">
          <MapPin size={16} color={COLORS.text.secondary} />
          <span
            className="text-xs font-normal"
            style={{ color: COLORS.text.secondary }}
          >
            {pitch.location.distance}
          </span>
          <div
            className="w-1 h-1 rounded-full mx-1"
            style={{ backgroundColor: COLORS.text.secondary }}
          />
          <span
            className="text-xs font-normal"
            style={{ color: COLORS.text.secondary }}
          >
            {pitch.location.district}
          </span>
          <div
            className="w-1 h-1 rounded-full mx-1"
            style={{ backgroundColor: COLORS.text.secondary }}
          />
          <span
            className="text-xs font-normal"
            style={{ color: COLORS.text.secondary }}
          >
            {pitch.location.address}
          </span>
        </div>

        {/* Amenities */}
        {/* <div className="flex flex-wrap gap-1 mb-3">
          {Object.entries(pitch.amenities)
            .filter(([_, available]) => available)
            .slice(0, 4)
            .map(([amenity, _]) => (
              <Badge
                key={amenity}
                variant="secondary"
                className="text-xs px-2 py-0 flex items-center gap-1"
                style={{
                  backgroundColor: COLORS.background.badge,
                  color: COLORS.text.secondary,
                }}
              >
                <span>
                  {getAmenityIcon(amenity as keyof typeof pitch.amenities)}
                </span>
                <span>
                  {getAmenityLabel(amenity as keyof typeof pitch.amenities)}
                </span>
              </Badge>
            ))}
        </div> */}

        <Separator
          className="my-4"
          style={{ backgroundColor: COLORS.border.separator }}
        />
      </div>
    </div>
  );
};

export default ListCard;
