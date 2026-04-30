import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDialog } from "@/context";
import { FilterHorizontalIcon, Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import FilterPlayersModal from "./search_filter_modal";

const SearchPlayers = () => {
  return (
    <div className="max-w-xl mx-auto my-6 flex items-center gap-4">
      <div className="bg-[#28292950] relative z-40 w-full backdrop-blur-md border border-[#282929] transition-all duration-700 flex justify-between  py-2 pl-3.5 pr-2 items-center rounded-full">
        <div className="w-full">
          <Input
            type="email"
            placeholder="Search players"
            className="border-transparent placeholder:text-xs py-2 focus:border-none text-white font-normal !text-xs pl-0.5 focus-visible:ring-0"
          />
        </div>
        <div className="">
          <button className="w-full bg-primary-ground flex items-center gap-1.5 justify-center font-normal hover:bg-primary-ground text-primary-text-ground h-9 px-5 rounded-full">
            <HugeiconsIcon icon={Search01Icon} size={16} strokeWidth={2} />
            <span className="text-xs">Search</span>
          </button>
        </div>
      </div>

      <div>
        <FilterPlayer />
      </div>
    </div>
  );
};

const FilterPlayer = () => {
  const { openDialog } = useDialog();

  const handleClick = () => {
    openDialog(<FilterPlayersModal />, "Players Filters", "30rem");
  };
  return (
    <div>
      <Button
        className="h-9 w-28 flex rounded-2xl hover:bg-primary-ground items-center gap-2 bg-primary-ground"
        onClick={handleClick}
      >
        <HugeiconsIcon
          icon={FilterHorizontalIcon}
          //   size={70}
          className="w-40 text-3xl h-40"
          color="#000000"
          strokeWidth={1.5}
        />
        <span className="text-primary-text-ground text-xs">Filter</span>
      </Button>
    </div>
  );
};

export default SearchPlayers;
