import { RankingIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import LeaderBoardTops from "./widgets/leaderboard_tops";
import LeaderBoardTabs from "./widgets/leaderboard_tabs";
import LeaderBoardList from "./widgets/leaderboard_list";

const LeaderBoard = () => {
  return (
    <div>
      <div className="flex items-end gap-2">
        <HugeiconsIcon
          icon={RankingIcon}
          size={20}
          color="white"
          strokeWidth={1.2}
          className=" transition duration-200"
        />
        <h3 className="text-clip text-white text-base tracking-wider uppercase font-medium leading-[100%]">
          Leader Boards
        </h3>
      </div>

      <Card className="bg-[#282929] shadow-none border-[#323430] pt-4 pb-0 gap-3 mt-5">
        {/* <CardHeader className="items-center px-3">
          <CardTitle className="text-white text-[15px] font-normal flex items-center gap-1.5">
            Upcoming Match
          </CardTitle>
          <CardAction className="text-[#e9fb65] text-xs self-center justify-self-center">
            View More
          </CardAction>
        </CardHeader> */}
        <CardContent className="grid grid-cols-4  items-end gap-2.5">
          <div className="col-span-2">
            <LeaderBoardTabs />
            <LeaderBoardTops />
          </div>
          <div className="col-span-2">
            <LeaderBoardList />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LeaderBoard;
