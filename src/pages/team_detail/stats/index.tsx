import TopSoccers from "./top_soccers";
import TopAssists from "./top_assists";
import Overview from "./overview";
import WinsLoseSteak from "./wins_lose_steak";
import LastMatches from "./last_matches";

const StatsTab = () => {
  return (
    <div className="p-6">
      <div>
        <h1 className="text-white">Team Statistics</h1>
        <span className="text-sm text-[#6A6A6A]">Season 2024/25</span>
      </div>
      <div>
        <Overview />
      </div>
      <div className="grid grid-cols-5 gap-4 mt-5">
        <div className="col-span-3">
          <WinsLoseSteak />
        </div>
        <div className="col-span-2">
          <LastMatches />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-5">
        <TopSoccers />
        <TopAssists />
      </div>
    </div>
  );
};

export default StatsTab;
