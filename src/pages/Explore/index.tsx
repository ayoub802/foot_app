import ListCard from "@/components/cards/ListCard";
import MapView from "@/components/MapView";
import Search from "@/components/Search";
import { PITCHES, SAMPLE_SOCCER_PITCHES } from "@/constant";

const ExplorePage = () => {
  return (
    <div className="w-full">
      <Search />
      <div className="grid sm:grid-cols-2 xl:grid-cols-5 relative">
        <div className="xl:col-span-3 p-8">
          <div className="flex items-center justify-between">
            <h3 className="text-white text-base">over 1,000 pitch</h3>
          </div>
          <div className="mt-10">
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {SAMPLE_SOCCER_PITCHES.map((pitch, index) => (
                <ListCard
                  key={index}
                  pitch={pitch}
                  onBookNow={() => {}}
                  onViewDetails={() => {}}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="xl:col-span-2 sticky top-0 h-screen py-8 px-5">
          <div className="w-full mx-auto h-full overflow-hidden rounded-2xl">
            <MapView />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExplorePage;
