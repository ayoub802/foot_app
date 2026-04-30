import GameCard from "@/components/cards/GameCard";
import TitleText from "@/components/Titles";
import {
  LIVE_MATCHES,
  SAMPLE_SOCCER_PITCHES,
  SPORTS_CATEGORIES,
  UPCOMING_MATCHES,
} from "@/constant";
import React from "react";
import ActivityFeed from "./activity";
import Categories from "./categories";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight02Icon,
  FootballPitchIcon,
} from "@hugeicons/core-free-icons";
import ExploreCard from "./explore_card";
import LeaderBoard from "./leaderboards";
import Greeting from "./greeting";
import PlayerMayLike from "./player_may_like";

const HomePage = () => {
  return (
    <div className="px-24 my-4">
      <div className="grid grid-cols-4 gap-10">
        <div className="col-span-3 flex flex-col gap-2.5 ">
          <div className="mb-4">
            <Greeting />
          </div>

          <div className="mb-8">
            <LeaderBoard />
          </div>

          <div className="mb-9">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <HugeiconsIcon
                  icon={FootballPitchIcon}
                  size={24}
                  color="white"
                  // className="activeIcons"
                  strokeWidth={1.2}
                  className=" transition duration-200 rotate-45"
                />
                <h3 className="text-clip text-white text-base tracking-wider font-normal leading-[100%]">
                  Featured pitches
                </h3>
              </div>
              <div
                role="button"
                tabIndex={0}
                className="flex items-center gap-1.5 cursor-pointer"
              >
                <span className="text-[#e9fb65] text-xs">Explore more</span>
                <HugeiconsIcon
                  icon={ArrowRight02Icon}
                  size={20}
                  color="#e9fb65"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            <div className="mt-6">
              <div className="grid grid-cols-3 gap-4">
                {SAMPLE_SOCCER_PITCHES.map((pitch) => (
                  <ExploreCard
                    key={pitch.id}
                    pitch={pitch}
                    onBookNow={() => {}}
                    onViewDetails={() => {}}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mb-4">
            <PlayerMayLike />
          </div>
        </div>

        <div className="col-span-1">
          <ActivityFeed />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
