import React, { useEffect, useState, useRef } from "react";
// import DestincationSearch from "./destincation_search";
import { DEFAULT_SUGGESTIONS } from "@/constant";
import { X } from "lucide-react";
import SportSelect from "./widget/sport_select";
import DateSelection from "./widget/date";
import { Button } from "../ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon } from "@hugeicons/core-free-icons";
import Filter from "./widget/Filter";
import DestinationSelect from "./widget/location";

const Search: React.FC = () => {
  return (
    <div className="max-w-[50rem] mx-auto my-10 flex items-center gap-2">
      <div className="bg-[#28292950] relative z-40 w-full backdrop-blur-md border border-[#282929] transition-all duration-700 grid grid-cols-11 py-2.5 px-3 items-center rounded-full">
        <div className="col-span-3">
          <DestinationSelect />
        </div>
        <div className="col-span-3">
          <SportSelect />
        </div>
        <div className="col-span-3">
          <DateSelection />
        </div>
        <div className="col-span-2">
          <Button className="w-full bg-primary-ground hover:bg-primary-ground text-primary-text-ground h-10 rounded-full">
            <HugeiconsIcon icon={Search01Icon} size={70} strokeWidth={1.5} />
            <span className="text-xs">Search</span>
          </Button>
        </div>
      </div>
      <Filter />
    </div>
  );
};

export default Search;
