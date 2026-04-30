import React from "react";

interface PlayerRatingProps {
  player_rating: number;
  player_position: string;
}
const PlayerPositionRating: React.FC<PlayerRatingProps> = ({
  player_rating = 86,
  player_position = "GR",
}) => {
  return (
    <div className="flex flex-col items-center justify-center absolute top-[20px] -left-[16px] z-30">
      <div className="relative items-center flex flex-col justify-center w-[2.875rem] h-[3.75rem] flex-shrink-0">
        <svg
          width="46"
          height="60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute top-0 left-0 w-full h-full"
        >
          <path
            d="M.5 20.902c0-3.185 0-5.544.15-7.419.148-1.868.442-3.214 1.008-4.377A11.5 11.5 0 0 1 6.34 4.125c1.126-.637 2.451-1.014 4.307-1.278 1.862-.265 4.216-.412 7.395-.61L45.5.533v38.566c0 3.185 0 5.544-.15 7.419-.148 1.868-.442 3.214-1.008 4.377a11.5 11.5 0 0 1-4.681 4.981c-1.126.637-2.451 1.014-4.307 1.278-1.862.265-4.216.412-7.395.61L.5 59.467V20.902Z"
            fill="#E9FB65"
          ></path>
          <path
            d="M.5 20.902c0-3.185 0-5.544.15-7.419.148-1.868.442-3.214 1.008-4.377A11.5 11.5 0 0 1 6.34 4.125c1.126-.637 2.451-1.014 4.307-1.278 1.862-.265 4.216-.412 7.395-.61L45.5.533v38.566c0 3.185 0 5.544-.15 7.419-.148 1.868-.442 3.214-1.008 4.377a11.5 11.5 0 0 1-4.681 4.981c-1.126.637-2.451 1.014-4.307 1.278-1.862.265-4.216.412-7.395.61L.5 59.467V20.902Z"
            stroke="#E9FB65"
            stroke-opacity="0.08"
          ></path>
        </svg>
        <p className="text-[1.5rem] leading-[1.25] font-medium text-[#43472F] relative text-center">
          {player_rating}
        </p>
        <p className="text-[0.75rem] leading-[1] uppercase font-medium text-[#43472F] relative text-center">
          {player_position}
        </p>
      </div>
    </div>
  );
};

export default PlayerPositionRating;
