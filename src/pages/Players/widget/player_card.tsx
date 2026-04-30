import CardShape from "@/components/cards/PlayerCard/card_shape";
import PlayerPositionRating from "@/components/cards/PlayerCard/left_player_rating";
import PlayerImage from "@/components/cards/PlayerCard/playerImage";
import RatingRight from "@/components/cards/PlayerCard/rating_right";
import React from "react";

const PlayerCard = () => {
  return (
    <div className="relative max-w-max h-full">
      <PlayerShape />
    </div>
  );
};

const PlayerShape = () => {
  return (
    <div className="flex flex-col items-center justify-center relative w-[230px] h-[284px] bg-transparent outline-none border-none col-span-1  min-h-[16.75rem] cursor-auto">
      <div className="absolute top-14 right-3 z-40">
        <button className="flex mb-1 opacity-60 bg-transparent cursor-pointer">
          <div className="relative items-center flex-col justify-center w-[1.375rem] h-[1.45rem] flex flex-shrink-0">
            {/* <svg
            width="22"
            height="24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-0 top-0 w-full h-full "
          >
            <path
              d="M.5 13.69c0-2.072 0-3.596.095-4.808.095-1.205.281-2.06.632-2.798a7.5 7.5 0 0 1 2.951-3.231c.703-.417 1.538-.68 2.73-.883 1.198-.204 2.716-.343 4.778-.53L21.5.548v9.763c0 2.07 0 3.595-.095 4.807-.095 1.205-.281 2.06-.632 2.798a7.5 7.5 0 0 1-2.951 3.231c-.703.417-1.538.68-2.73.883-1.198.204-2.716.343-4.778.53L.5 23.453v-9.764Z"
              fill="#E9FB65"
            ></path>
            <path
              d="M.5 13.69c0-2.072 0-3.596.095-4.808.095-1.205.281-2.06.632-2.798a7.5 7.5 0 0 1 2.951-3.231c.703-.417 1.538-.68 2.73-.883 1.198-.204 2.716-.343 4.778-.53L21.5.548v9.763c0 2.07 0 3.595-.095 4.807-.095 1.205-.281 2.06-.632 2.798a7.5 7.5 0 0 1-2.951 3.231c-.703.417-1.538.68-2.73.883-1.198.204-2.716.343-4.778.53L.5 23.453v-9.764Z"
              stroke="#E9FB65"
              stroke-opacity="0.08"
            ></path>
          </svg> */}
            <img
              src="https://cdn-icons-png.flaticon.com/512/555/555593.png"
              className="h-6 w-auto"
              alt="Club Name"
            />
          </div>
        </button>
      </div>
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
