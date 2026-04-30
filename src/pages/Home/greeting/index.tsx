import {
  LaurelWreathLeft02Icon,
  LaurelWreathRight02Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Star, User } from "lucide-react";
const Greeting = () => {
  return (
    <div className="relative  rounded-2xl py-6 text-white shadow-xs overflow-hidden">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-medium">
            👋 Welcome back,{" "}
            <span className="text-[#e9fb65]">Younes Ayoub</span>!
          </h2>
          <p className="!mt-1.5 text-sm text-gray-300 font-normal">
            Your squad{" "}
            <span className="text-white font-medium">Street Legends</span> is
            waiting for you.
          </p>
        </div>
        <div className="flex flex-col items-center">
          <div className="flex items-center">
            <HugeiconsIcon
              icon={LaurelWreathLeft02Icon}
              size={40}
              color="#e9fb65"
              strokeWidth={1.5}
            />
            <div className="text-white text-5xl rounded-full flex items-center justify-center font-medium">
              4
            </div>
            <HugeiconsIcon
              icon={LaurelWreathRight02Icon}
              size={40}
              color="#e9fb65"
              strokeWidth={1.5}
            />
          </div>
          <span className="text-xs mt-1 text-[#e9fb65]">Your Rank</span>
        </div>
      </div>

      {/* <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
        <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
          <User size={20} className="text-yellow-400" />
          <div>
            <p className="font-medium text-white">My Profile</p>
            <p className="text-gray-400 text-xs">View stats</p>
          </div>
        </div>
        <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
          <Star size={20} className="text-yellow-400" />
          <div>
            <p className="font-medium text-white">Leaderboards</p>
            <p className="text-gray-400 text-xs">Check your position</p>
          </div>
        </div>
        <div className="bg-white/10 rounded-xl p-3 flex items-center gap-3">
          <img src="/icons/team.svg" alt="Team" className="w-5 h-5" />
          <div>
            <p className="font-medium text-white">My Team</p>
            <p className="text-gray-400 text-xs">Line-up & matches</p>
          </div>
        </div>
      </div> */}
    </div>
  );
};

export default Greeting;
