import React from "react";

interface props {
  player_rate: number;
}

const RatingRight: React.FC<props> = ({ player_rate }) => {
  return (
    <div className="absolute top-14 right-3 z-40">
      <button className="flex mb-1 opacity-60 bg-transparent cursor-pointer">
        <div className="relative items-center flex-col justify-center w-[1.375rem] h-[1.5rem] flex flex-shrink-0">
          <svg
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
          </svg>
          <p className="text-[#43472F] text-[0.875rem] font-medium relative text-center">
            {player_rate}
          </p>
        </div>
      </button>
    </div>
  );
};

export default RatingRight;
