import { ScrollArea } from "@/components/ui/scroll-area";
import { SPORTS_CATEGORIES } from "@/constant";
import type { CategoryData } from "@/modules/data";
import { HugeiconsIcon } from "@hugeicons/react";
import { useEffect, useRef, useState } from "react";

interface SportSelectProps {
  onSportSelect?: (sportId: string) => void;
  selectedSport?: string;
}

interface SportItemsProps {
  sports: CategoryData[];
  onSportSelect: (sportId: string) => void;
  selectedSport?: string;
}

const SportSelect = ({ onSportSelect, selectedSport }: SportSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const modalRef = useRef<HTMLDivElement>(null);

  const selectedSportData = SPORTS_CATEGORIES.find(
    (sport) => sport.id === selectedSport
  );

  const filteredSports = SPORTS_CATEGORIES.filter((sport) =>
    sport.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const handleSportSelect = (sportId: string) => {
    onSportSelect?.(sportId);
    // setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className="relative w-full" ref={modalRef}>
      <div className="flex-1 relative pl-3">
        <label className="text-white text-sm block">What</label>
        <div className="flex justify-between items-center">
          <input
            type="text"
            placeholder={
              selectedSportData ? selectedSportData.name : "Choose your sport"
            }
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={() => setIsOpen(true)}
            className="w-full bg-transparent text-white placeholder-gray-400 outline-none text-xs py-1"
          />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-400 hover:text-white ml-1.5"
          >
            <svg
              className={`w-3.5 h-3.5 transform transition-transform ${
                isOpen ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <SportItems
          sports={filteredSports}
          onSportSelect={handleSportSelect}
          selectedSport={selectedSport}
        />
      )}
    </div>
  );
};

const SportItems = ({
  sports,
  onSportSelect,
  selectedSport,
}: SportItemsProps) => {
  console.log("the Sport Selection => ", selectedSport);

  return (
    <div className="absolute top-full mt-5 w-sm bg-[#202021] overflow-hidden border-[#282929] p-3 pb-5 rounded-3xl shadow-xl z-[100] border">
      <ScrollArea className="h-auto w-full">
        <h2 className="pl-3 text-white text-sm pt-1 mb-4">Suggested Sports</h2>

        <div className="grid grid-cols-2 gap-3 px-3">
          {sports.map((sport) => {
            const isSelected = selectedSport === sport.id;

            return (
              <button
                key={sport.id}
                onClick={() => onSportSelect(sport.id)}
                className={`
                  relative flex flex-col items-center justify-center transition-all duration-300 cursor-pointer p-4 rounded-2xl border border-[#282929]
                  ${
                    isSelected
                      ? "ring-2 ring-white ring-opacity-60 shadow-lg"
                      : "hover:border-primary-ground"
                  }
                `}
              >
                <div className="relative z-10 flex flex-col items-center gap-2.5">
                  {/* <IconComponent
                    className="w-8 h-8 text-white mb-2"
                    strokeWidth={1.5}
                  /> */}
                  <HugeiconsIcon
                    icon={sport.icon}
                    size={25}
                    strokeWidth={1.5}
                    className="text-white"
                  />
                  <span className="text-white text-xs font-medium">
                    {sport.name}
                  </span>
                </div>

                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-white rounded-full flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-green-600"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {sports.length === 0 && (
          <div className="px-4 py-8 text-center text-gray-400">
            No sports found matching your search
          </div>
        )}
      </ScrollArea>
    </div>
  );
};

export default SportSelect;
