import { Location06Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface props {
  suggestions: any[];
  handleSuggestionClick: (suggestion: any) => void;
}

const SuggestionList: React.FC<props> = ({
  suggestions,
  handleSuggestionClick,
}) => {
  return (
    <div className="absolute top-full mt-5 w-sm transition-all duration-300  -left-1 bg-[#202021] overflow-hidden border-[#282929] p-3 rounded-3xl  shadow-xl z-[10000] border">
      <ScrollArea className="h-[26rem] w-full">
        {suggestions?.length > 0 && suggestions[0]?.label && (
          <h2 className="pl-3.5 text-white text-sm pt-2">
            Suggested destinations
          </h2>
        )}
        <ul className="mt-3 grid gap-1">
          {suggestions.map((sug: any) => (
            <li
              key={sug.place_id || sug.id}
              onClick={() => handleSuggestionClick(sug)}
              className="px-2 py-2.5 cursor-pointer hover:bg-[#28292910] transition-all duration-200 rounded-2xl"
            >
              <div className="flex items-center gap-2.5">
                <div className="overflow-hidden w-13 h-13 rounded-md bg-[#282929] grid place-content-center">
                  {!sug.label ? (
                    <div className="">
                      {" "}
                      <HugeiconsIcon
                        icon={Location06Icon}
                        size={28}
                        color="#ffffff"
                        strokeWidth={1.5}
                      />
                    </div>
                  ) : (
                    <img
                      src={sug.icons}
                      className="w-full h-full object-center"
                    />
                  )}
                </div>
                <div>
                  <div className="font-normal text-sm text-white">
                    {sug.structured_formatting?.main_text || sug.label}
                  </div>
                  <div className="text-xs text-gray-500">
                    {sug.structured_formatting?.secondary_text ||
                      sug.description}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
};

export default SuggestionList;
