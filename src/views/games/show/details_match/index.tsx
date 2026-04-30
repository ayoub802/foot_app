import { Separator } from "@/components/ui/separator";
import {
  Calendar03Icon,
  ChampionIcon,
  City02Icon,
  Clock01Icon,
  DiscoverCircleIcon,
  FootballPitchIcon,
  Location01Icon,
  Plant03Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

const MatchDetail = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Match Details</h1>
      </div>

      <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl p-6 space-y-4 mt-4">
        <div className="grid grid-cols-7 gap-2">
          <div className="col-span-2 flex flex-col gap-2">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs leading-[100%] text-gray-400">Date</span>
            </div>
            <span className="text-base text-white">21.07.2025</span>
          </div>

          <div className="col-span-2 flex flex-col gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={Clock01Icon}
                size={16}
                color="#5E6170"
                strokeWidth={2}
              />
              <span className="text-xs text-gray-400">Time</span>
            </div>
            <span className="text-sm text-white">01:00</span>
          </div>

          <div className="col-span-2 flex flex-col gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={ChampionIcon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs text-gray-400">Match Type</span>
            </div>
            <span className="text-sm text-white">Friendly</span>
          </div>

          <div className="col-span-1 flex flex-col gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={DiscoverCircleIcon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs text-gray-400">Match Status</span>
            </div>
            <span className="text-sm text-white">Upcoming</span>
          </div>
        </div>

        <Separator className="bg-[#2c2c2c] my-8" />

        <div className="grid grid-cols-7 gap-2">
          <div className="flex flex-col col-span-2 gap-2">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={Location01Icon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs leading-[100%] text-gray-400">
                Location
              </span>
            </div>
            <span className="text-base text-white">
              Derb Sultan, Derb Tolba
            </span>
          </div>
          <div className="flex flex-col col-span-2 gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={City02Icon}
                size={16}
                color="#5E6170"
                strokeWidth={2}
              />
              <span className="text-xs text-gray-400">City</span>
            </div>
            <span className="text-sm text-white">Casablanca</span>
          </div>
          <div className="flex flex-col col-span-2 gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={FootballPitchIcon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs text-gray-400">Pitch</span>
            </div>
            <span className="text-sm text-white">Omar Fekri</span>
          </div>
          <div className="flex flex-col col-span-1 gap-1.5">
            <div className="flex items-end gap-1">
              <HugeiconsIcon
                icon={Plant03Icon}
                size={16}
                color="#5E6170"
                strokeWidth={1.5}
              />
              <span className="text-xs text-gray-400">Pitch Type</span>
            </div>
            <span className="text-sm text-white">Artificial</span>
          </div>
        </div>

        {/* <Separator className="bg-[#2c2c2c] my-8" /> */}
      </div>
    </div>
  );
};

export default MatchDetail;
