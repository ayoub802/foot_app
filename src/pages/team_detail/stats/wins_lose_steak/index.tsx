import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Award02Icon,
  ChampionIcon,
  StarAward01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { TrendingUp } from "lucide-react";

const WinsLoseSteak = () => {
  return (
    <Card className="bg-[#202021] border py-4 h-full border-[#2c2c2c]">
      <CardHeader>
        <CardTitle className="text-white text-xl font-normal">
          Wins & Lose Streaks
        </CardTitle>
        <CardDescription className="text-xs">
          January - December 2025
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="py-4 flex flex-col gap-2 justify-center items-center bg-green-900/10 rounded-lg">
            <HugeiconsIcon
              icon={ChampionIcon}
              size={40}
              color="#0d542b"
              strokeWidth={1.5}
            />

            <h3 className="text-2xl text-[#16610E] font-semibold">7</h3>
            <span className="text-xs leading-[100%] text-[#6A6A6A]">
              Longest Win Steak
            </span>
          </div>
          <div className="py-4 flex flex-col gap-2 justify-center items-center bg-blue-900/10 rounded-lg">
            <HugeiconsIcon
              icon={StarAward01Icon}
              size={40}
              color="#1c398e"
              strokeWidth={1.5}
            />

            <h3 className="text-2xl text-[#1c398e] font-semibold">12</h3>
            <span className="text-xs leading-[100%] text-[#6A6A6A]">
              Longest Unbeaten
            </span>
          </div>
        </div>

        <div className="mt-4 px-4 py-2.5 bg-[#232220] rounded-lg flex items-center justify-between">
          <h3 className="text-[#6A6A6A] text-sm">Current Streak</h3>
          <div className="flex items-center  gap-1.5 text-white">
            <TrendingUp size={16} className="text-green-400" />
            <span>3 Wins</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WinsLoseSteak;
