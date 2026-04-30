import React from "react";
import RatingRight from "./rating_right";
import CardShape from "./card_shape";
import PlayerImage from "./playerImage";
import PlayerPositionRating from "./left_player_rating";

const PlayerCard = () => {
  return (
    <div className="flex flex-col items-center justify-center relative w-[230px] h-[284px] bg-transparent outline-none border-none col-span-1  min-h-[16.75rem] cursor-auto">
      <RatingRight player_rate={86} />
      <CardShape />
      <div className="w-full h-full absolute z-10 mask-image-style"></div>
      <PlayerImage />
      <PlayerPositionRating player_position="GR" player_rating={86} />
      <div className="flex flex-col items-center justify-center z-30 pt-[80px]">
        <p className="text-white leading-[1]">Miguel</p>
        <p className="text-white font-medium text-2xl">Paiva</p>
      </div>
      <div className="relative flex justify-around w-[144px] z-30">
        <div className="pt-3 flex flex-col z-10 w-11">
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              89
            </p>
            <p className="text-white text-[0.875rem] ml-1">OFE</p>
          </div>
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              84
            </p>
            <p className="text-white text-[0.875rem] ml-1">DEF</p>
          </div>
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              85
            </p>
            <p className="text-white text-[0.875rem] ml-1">TAC</p>
          </div>
        </div>
        <svg
          width="2"
          height="64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            paddingBlockStart: 12,
          }}
        >
          <path d="M1 0v64" stroke="url(#divider-green_svg__a)"></path>
          <defs>
            <linearGradient
              id="divider-green_svg__a"
              x1="1"
              y1="0"
              x2="1"
              y2="64"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#E9FB65"></stop>
              <stop offset="1" stop-color="#E9FB65" stop-opacity="0"></stop>
            </linearGradient>
          </defs>
        </svg>
        <div className="pt-3 flex flex-col z-10 w-11">
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              83
            </p>
            <p className="text-white text-[0.875rem] ml-1">MEN</p>
          </div>
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              83
            </p>
            <p className="text-white text-[0.875rem] ml-1">FIS</p>
          </div>
          <div className="flex items-center pb-0.5">
            <p className="text-[0.875rem] text-white leading-[1.25] font-medium">
              99
            </p>
            <p className="text-white text-[0.875rem] ml-1">FPL</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
