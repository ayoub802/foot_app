import PitchCard from "@/components/cards/PitchCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FootballPitchIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const PositionCard = () => {
  return (
    <Card className="bg-[#202021] py-4 col-span-1 border-[#282929]">
      {" "}
      <CardHeader className="items-center px-3 w-full">
        <CardTitle className="text-[#9194A3] text-xs font-normal flex items-center gap-1.5">
          <HugeiconsIcon
            icon={FootballPitchIcon}
            size={16}
            strokeWidth={1.5}
            className="rotate-90"
          />
          Positions
        </CardTitle>
      </CardHeader>
      <CardContent className="px-3 relative">
        <PitchCard />
        <div className="flex items-center gap-2 mt-2">
          <div className="relative items-center flex flex-col justify-center w-[2rem] h-[2.25rem] flex-shrink-0">
            <svg
              width="32"
              height="36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute top-0 left-0 w-full h-full"
            >
              <path
                d="M.5 14.025c0-2.125 0-3.69.1-4.93.097-1.236.29-2.11.655-2.859a7.5 7.5 0 0 1 3.051-3.248c.725-.41 1.585-.658 2.812-.833 1.232-.176 2.794-.274 4.915-.406L31.5.532v21.443c0 2.125 0 3.69-.1 4.93-.097 1.236-.29 2.11-.655 2.859a7.5 7.5 0 0 1-3.051 3.248c-.725.41-1.585.658-2.812.833-1.233.176-2.794.273-4.915.406L.5 35.468V14.025Z"
                fill="#E9FB65"
              ></path>
              <path
                d="M.5 14.025c0-2.125 0-3.69.1-4.93.097-1.236.29-2.11.655-2.859a7.5 7.5 0 0 1 3.051-3.248c.725-.41 1.585-.658 2.812-.833 1.232-.176 2.794-.274 4.915-.406L31.5.532v21.443c0 2.125 0 3.69-.1 4.93-.097 1.236-.29 2.11-.655 2.859a7.5 7.5 0 0 1-3.051 3.248c-.725.41-1.585.658-2.812.833-1.233.176-2.794.273-4.915.406L.5 35.468V14.025Z"
                stroke="currentColor"
                stroke-opacity="0.08"
              ></path>
            </svg>
            <p className="text-[13px] leading-[1] uppercase font-medium text-[#43472F] relative text-center">
              GK
            </p>
          </div>

          <div className="grid gap-1.5">
            <h3 className="text-white text-xs text-clip font-normal leading-[100%]">
              Goal Keeper
            </h3>
            <span className="text-gray-500 text-[10px] font-normal  leading-[100%]">
              No assaigned role
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PositionCard;
