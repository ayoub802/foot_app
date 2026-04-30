import React from "react";
import type { Leader } from "@/modules/data";
import { FaCaretUp, FaCaretDown, FaEquals } from "react-icons/fa";
import { leaderboardData } from "@/constant";
import PlayerImage from "@/components/cards/PlayerCard/playerImage";

interface LeaderRowProps {
  leader: Leader;
  index: number;
}

const LeaderRow = ({ leader, index }: LeaderRowProps) => {
  const isEven = index % 2 === 0;

  const trendIcon =
    leader.trend === "up" ? (
      <FaCaretUp className="text-green-400 text-xs" />
    ) : leader.trend === "down" ? (
      <FaCaretDown className="text-red-500 text-xs" />
    ) : (
      <FaEquals className="text-white text-xs" />
    );

  return (
    <div
      className={`flex items-center justify-between pl-8  py-2 ${
        isEven ? "bg-transparent" : "bg-[#1d1c1b]"
      } ${leader.muted ? "opacity-50 " : ""}`}
    >
      <div className="flex items-center gap-2">
        <div className="flex flex-col items-center">
          <span className="font-medium text-sm text-white">{leader.rank}</span>
          {trendIcon}
        </div>
        <PlayerShape />
        <div className="flex flex-col items-start gap-0.5">
          <span className="text-white text-sm">{leader.name}</span>
          <span className="text-[#9da0a2] text-xs">{leader.position}</span>
        </div>
      </div>
      {/* <span className="text-green-400 text-sm font-medium">
        {leader.score.toLocaleString()}
      </span> */}
      <div className="rounded-md overflow-hidden justify-self-end w-16 h-[2.5rem] ">
        <img
          src={
            "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
          }
          alt={"Union Nogueirense F. C."}
          className="w-full h-full object-contain p-1"
        />
      </div>
    </div>
  );
};

const LeaderBoardList = () => {
  return (
    <div className="text-white">
      {leaderboardData.map((leader, index) => (
        <LeaderRow key={leader.id} leader={leader} index={index} />
      ))}
    </div>
  );
};

const PlayerShape = () => {
  return (
    <div className="overflow-hidden relative">
      <svg
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-13 h-15 relative z-10"
      >
        <path
          d="M211.145 39.386v-.001L204.99 26.2l-.002-.004a6.356 6.356 0 0 0-1.843-2.274 6.734 6.734 0 0 0-2.696-1.253h-.002L130.323 6.764s0 0 0 0a10.591 10.591 0 0 0-4.698 0s0 0 0 0L55.497 22.67l.11.488-.11-.488a6.73 6.73 0 0 0-2.667 1.264 6.35 6.35 0 0 0-1.819 2.263l-.001.003-6.154 13.182v.001a5.263 5.263 0 0 1-1.35 1.754c-.575.49-1.254.86-1.992 1.087l-.005.002-24.512 7.799a6.418 6.418 0 0 0-3.223 2.183 5.955 5.955 0 0 0-1.274 3.594h0v195.156a5.962 5.962 0 0 0 1.276 3.592 6.423 6.423 0 0 0 3.22 2.184l.005.002 107.765 34.275h.002c2.083.652 4.329.652 6.412 0h.002l107.817-34.275.004-.002a6.425 6.425 0 0 0 3.221-2.184 5.962 5.962 0 0 0 1.276-3.592V55.831a5.956 5.956 0 0 0-1.274-3.594 6.417 6.417 0 0 0-3.223-2.183h-.005l-24.507-7.799h-.004a5.602 5.602 0 0 1-1.996-1.1 5.257 5.257 0 0 1-1.346-1.77Z"
          stroke="currentcolor"
          stroke-linecap="round"
          stroke-linejoin="round"
          shape-rendering="geometricPrecision"
          className="scale-20 stroke-[5] stroke-[#FFD700]"
        ></path>
      </svg>
      <div className="w-0 overflow-hidden">
        <PlayerImage className="!-top-0 !w-13  -z-0" />
      </div>
    </div>
  );
};
export default LeaderBoardList;
