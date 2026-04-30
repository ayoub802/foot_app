import React from "react";
import { Progress } from "@/components/ui/progress";
import { GiCrown } from "react-icons/gi";
import PlayerImage from "@/components/cards/PlayerCard/playerImage";
import { HugeiconsIcon } from "@hugeicons/react";
import { Crown02Icon, RunningShoesIcon } from "@hugeicons/core-free-icons";
import { LuBrickWall } from "react-icons/lu";

type StatRowProps = {
  label: string;
  teamAValue: number;
  teamBValue: number;
  isPercentage?: boolean;
};

const StatRow: React.FC<StatRowProps> = ({
  label,
  teamAValue,
  teamBValue,
  isPercentage = false,
}) => {
  const total = teamAValue + teamBValue;
  const teamAPercent = total === 0 ? 50 : (teamAValue / total) * 100;
  const teamBPercent = total === 0 ? 50 : (teamBValue / total) * 100;

  return (
    <div className="w-full mb-4">
      <div className="flex justify-center items-center text-sm text-white font-medium">
        <span className="text-gray-300">{label}</span>
      </div>
      <div className="flex justify-between text-sm text-white font-medium mb-1">
        <span>{isPercentage ? `${teamAValue}%` : teamAValue}</span>
        <span>{isPercentage ? `${teamBValue}%` : teamBValue}</span>
      </div>

      <div className="relative h-1.5 rounded-full overflow-hidden">
        <div className="grid grid-cols-2 gap-3.5">
          <Progress
            value={teamAPercent}
            className="w-full bg-[#2c2c2c] h-1.5"
            progressIndicator="!bg-green-500"
            isRight
          />
          <Progress
            value={teamBPercent}
            className="w-full bg-[#2c2c2c] h-1.5"
            progressIndicator="!bg-blue-500"
          />
        </div>
      </div>
    </div>
  );
};

const StatsGame = () => {
  const stats = [
    { label: "Ball possession", teamA: 37, teamB: 63, isPercentage: true },
    { label: "Win Rate %", teamA: 4, teamB: 6, isPercentage: true },
    { label: "Average Goals per game", teamA: 5, teamB: 2 },
    { label: "Longest Win Streak", teamA: 10, teamB: 9 },
    { label: "Goals Scored", teamA: 1, teamB: 1 },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Stats of The Match</h1>
      </div>
      <div className="bg-[#202021] border border-[#2c2c2c] rounded-lg px-6 py-4 space-y-4 mt-4">
        <ManofTheMatch />
        {stats.map((stat, index) => (
          <StatRow
            key={index}
            label={stat.label}
            teamAValue={stat.teamA}
            teamBValue={stat.teamB}
            isPercentage={stat.isPercentage}
          />
        ))}
      </div>
    </div>
  );
};

const ManofTheMatch = () => {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3.5">
        <div>
          <div className="flex items-center gap-1.5 mb-4">
            <HugeiconsIcon
              icon={Crown02Icon}
              size={18}
              color="#5E6170"
              strokeWidth={1.5}
            />
            <h3 className="text-xs text-white ">The Man of the match</h3>
          </div>
          <div className="flex flex-col ml-5 justify-start items-start gap-2.5">
            <div className="relative  max-w-max h-20">
              <PlayerShape />
              <div className="absolute z-50 -top-3 -right-2 text-[#FFD700]">
                <GiCrown size={40} className="rotate-[35deg]" />
              </div>
            </div>

            <div>
              <h3 className="text-white text-sm font-normal mt-2 text-center">
                Miguel Paiva
              </h3>
              <span className="text-xs text-gray-400">GK</span>
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center gap-1.5 mb-4">
            <HugeiconsIcon
              icon={RunningShoesIcon}
              size={18}
              color="#5E6170"
              strokeWidth={1.5}
            />
            <h3 className="text-xs text-white ">Playmaker (Assist King)</h3>
          </div>
          <div className="flex flex-col ml-5 justify-start items-start gap-2.5">
            <div className="relative  max-w-max h-20">
              <PlayerShape />
              <div className="absolute z-50 -top-3 -right-2 text-[#FFD700]">
                <GiCrown size={40} className="rotate-[35deg]" />
              </div>
            </div>

            <div>
              <h3 className="text-white text-sm font-normal mt-2 text-center">
                Miguel Paiva
              </h3>
              <span className="text-xs text-gray-400">GK</span>
            </div>
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1.5 mb-4">
            <LuBrickWall size={18} color="#5E6170" />
            <h3 className="text-xs text-white ">Wall (Best Defander)</h3>
          </div>
          <div className="flex flex-col ml-5 justify-start items-start gap-2.5">
            <div className="relative  max-w-max h-20">
              <PlayerShape />
              <div className="absolute z-50 -top-3 -right-2 text-[#FFD700]">
                <GiCrown size={40} className="rotate-[35deg]" />
              </div>
            </div>

            <div>
              <h3 className="text-white text-sm font-normal mt-2 text-center">
                Miguel Paiva
              </h3>
              <span className="text-xs text-gray-400">GK</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PlayerShape = () => {
  return (
    <div className="overflow-hidden relative">
      <svg
        //   width="256"
        //   height="100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-20 h-28 relative z-10"
      >
        <path
          d="M211.145 39.386v-.001L204.99 26.2l-.002-.004a6.356 6.356 0 0 0-1.843-2.274 6.734 6.734 0 0 0-2.696-1.253h-.002L130.323 6.764s0 0 0 0a10.591 10.591 0 0 0-4.698 0s0 0 0 0L55.497 22.67l.11.488-.11-.488a6.73 6.73 0 0 0-2.667 1.264 6.35 6.35 0 0 0-1.819 2.263l-.001.003-6.154 13.182v.001a5.263 5.263 0 0 1-1.35 1.754c-.575.49-1.254.86-1.992 1.087l-.005.002-24.512 7.799a6.418 6.418 0 0 0-3.223 2.183 5.955 5.955 0 0 0-1.274 3.594h0v195.156a5.962 5.962 0 0 0 1.276 3.592 6.423 6.423 0 0 0 3.22 2.184l.005.002 107.765 34.275h.002c2.083.652 4.329.652 6.412 0h.002l107.817-34.275.004-.002a6.425 6.425 0 0 0 3.221-2.184 5.962 5.962 0 0 0 1.276-3.592V55.831a5.956 5.956 0 0 0-1.274-3.594 6.417 6.417 0 0 0-3.223-2.183h-.005l-24.507-7.799h-.004a5.602 5.602 0 0 1-1.996-1.1 5.257 5.257 0 0 1-1.346-1.77Z"
          stroke="currentcolor"
          stroke-linecap="round"
          stroke-linejoin="round"
          shape-rendering="geometricPrecision"
          className="scale-30 stroke-[5] stroke-[#FFD700]"
        ></path>
      </svg>
      <PlayerImage className="!-top-0 -z-0" />
    </div>
  );
};

export default StatsGame;
