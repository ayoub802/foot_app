import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  FootballPitchIcon,
  MoneyBag02Icon,
  Time04Icon,
  UserMultiple02Icon,
} from "@hugeicons/core-free-icons";
import { ScrollArea } from "../../ui/scroll-area";
import { Separator } from "../../ui/separator";
import PriceRange from "./price_range";
import { GiGrass } from "react-icons/gi";
import { MdStadium } from "react-icons/md";
import { Checkbox } from "@/components/ui/checkbox";
import Amentities from "./amentities";

interface FilterState {
  priceRange: [number, number];
  pitchType: string[];
  timeSlots: string[];
  capacity: string;
  rating: number;
  amenities: string[];
  location: string;
  dateRange: {
    startDate: string;
    endDate: string;
  };
}

const PitchType = ({ setFilters, filters }: any) => {
  const toggleArrayFilter = (category: keyof FilterState, value: string) => {
    setFilters((prev: any) => {
      const currentArray = prev[category] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value];
      return { ...prev, [category]: newArray };
    });
  };

  const pitchTypes = [
    {
      id: "grass",
      label: "Natural Grass",
      icon: <GiGrass />,
      color: "#4F7942",
    },
    {
      id: "artificial",
      label: "Artificial Turf",
      icon: "🏟️",
      color: "#981717",
    },
    {
      id: "indoor",
      label: "Indoor Court",
      icon: <MdStadium />,
      color: "#f9c852",
    },
    {
      id: "futsal",
      label: "Futsal Court",
      icon: "🏢",
      color: "#020254",
    },
  ];
  return (
    <div className="my-8 w-full">
      <label className="flex items-center gap-3 text-base text-clip tracking-wide font-normal text-white mb-4">
        <HugeiconsIcon
          icon={FootballPitchIcon}
          size={25}
          strokeWidth={1.5}
          className=""
        />
        Pitch Type
      </label>

      <div className="grid grid-cols-2 gap-3">
        {pitchTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => toggleArrayFilter("pitchType", type.id)}
            className={`py-3 rounded-xl border h-32 transition-all justify-center items-center grid ${
              filters.pitchType.includes(type.id)
                ? "border-primary-ground bg-primary-ground text-primary-text-ground"
                : "border-[#282929] hover:border-primary-ground text-white"
            }`}
          >
            <div
              className={`text-[45px]  mx-auto`}
              style={{
                color: type.color,
              }}
            >
              {type.icon}
            </div>
            <h3 className="font-normal text-sm ">{type.label}</h3>
          </button>
        ))}
      </div>
    </div>
  );
};

const PreferedTime = ({ timeSlots, filters, setFilters }: any) => {
  const toggleArrayFilter = (category: keyof FilterState, value: string) => {
    setFilters((prev: any) => {
      const currentArray = prev[category] as string[];
      const newArray = currentArray.includes(value)
        ? currentArray.filter((item) => item !== value)
        : [...currentArray, value];
      return { ...prev, [category]: newArray };
    });
  };

  return (
    <div className="my-8">
      <label className="flex items-center gap-3 text-base text-clip tracking-wide font-normal text-white mb-4">
        <HugeiconsIcon icon={Time04Icon} size={24} strokeWidth={1.5} />
        Time of day
      </label>
      <div className="grid gap-5 mt-6 ml-4">
        {timeSlots.map((slot: any) => (
          <div className="flex items-start gap-4">
            <Checkbox className="w-6 rounded-sm h-6" />
            <div>
              <h2 className="text-[17px] text-white text-clip">{slot.label}</h2>
              <p className="text-sm text-[#999]">{slot.desc}</p>
            </div>
          </div>
          // <button
          //   key={slot.id}
          //   onClick={() => toggleArrayFilter("timeSlots", slot.id)}
          //   className={`p-4 rounded-lg border-2 transition-all text-left ${
          //     filters.timeSlots.includes(slot.id)
          //       ? "border-green-500 bg-green-50 text-green-700"
          //       : "border-gray-200 hover:border-gray-300"
          //   }`}
          // >
          //   <div className="flex items-center gap-3">
          //     <span className="text-xl">{slot.icon}</span>
          //     <div>
          //       <div className="font-medium">{slot.label}</div>
          //     </div>
          //   </div>
          // </button>
        ))}
      </div>
    </div>
  );
};

const FilterModal = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [20, 150],
    pitchType: [],
    timeSlots: [],
    capacity: "",
    rating: 0,
    amenities: [],
    location: "",
    dateRange: {
      startDate: "",
      endDate: "",
    },
  });

  const timeSlots = [
    {
      id: "morning",
      label: "Morning",
      desc: "Starts before 12 PM",
      icon: "🌅",
    },
    {
      id: "afternoon",
      label: "Afternoon",
      desc: "Starts after 12 PM",
      icon: "☀️",
    },
    { id: "evening", label: "Evening", desc: "Starts after 6 PM", icon: "🌆" },
    { id: "night", label: "Night", desc: "Starts after 10 PM", icon: "🌙" },
  ];

  const capacities = [
    { id: "5v5", label: "5 vs 5", players: "10 players" },
    { id: "7v7", label: "7 vs 7", players: "14 players" },
    { id: "11v11", label: "11 vs 11", players: "22 players" },
  ];

  const handlePriceChange = (index: number, value: number) => {
    const newRange = [...filters.priceRange] as [number, number];
    newRange[index] = value;
    setFilters((prev) => ({ ...prev, priceRange: newRange }));
  };

  const clearFilters = () => {
    setFilters({
      priceRange: [20, 150],
      pitchType: [],
      timeSlots: [],
      capacity: "",
      rating: 0,
      amenities: [],
      location: "",
      dateRange: { startDate: "", endDate: "" },
    });
  };

  const applyFilters = () => {
    console.log("Applying filters:", filters);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <ScrollArea className="h-[45rem]">
      <div className="grid ">
        <div className="mb-8 mt-2 w-full">
          <label className="flex items-center gap-2 text-base text-clip tracking-wide font-normal text-white mb-4">
            <HugeiconsIcon
              icon={UserMultiple02Icon}
              size={22}
              strokeWidth={1.5}
            />
            Pitch Capacity
          </label>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {capacities.map((capacity) => (
              <button
                key={capacity.id}
                onClick={() =>
                  setFilters((prev) => ({ ...prev, capacity: capacity.id }))
                }
                className={`py-4 rounded-2xl border cursor-pointer w-full transition-all ${
                  filters.capacity === capacity.id
                    ? "border-primary-ground bg-primary-ground text-primary-text-ground"
                    : "border-[#282929] hover:border-primary-ground text-white"
                }`}
              >
                <h3 className="font-medium text-lg ">{capacity.label}</h3>
                <p className="text-sm text-gray-600">{capacity.players}</p>
              </button>
            ))}
          </div>
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none " />

        <div className="my-8 w-full">
          <div className="flex items-start gap-2 mb-4">
            <HugeiconsIcon
              icon={MoneyBag02Icon}
              size={25}
              color="white"
              strokeWidth={1.5}
            />
            <div className="grid gap-1">
              <label className="flex items-center gap-2 text-lg leading-[100%] text-clip tracking-wide font-normal text-white ">
                Price Range (per hour)
              </label>
              <p className="text-gray-500 text-sm">
                Trip price, includes all fees
              </p>
            </div>
          </div>
          <PriceRange
            min={100}
            max={1000}
            step={50}
            // onChange={handlePriceChange}
          />
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none " />

        <PitchType filters={filters} setFilters={setFilters} />

        <Separator className="bg-[#ffffff1a] shadow-none " />

        <PreferedTime
          timeSlots={timeSlots}
          filters={filters}
          setFilters={setFilters}
        />

        <Separator className="bg-[#ffffff1a] shadow-none " />

        <Amentities />
      </div>
    </ScrollArea>
  );
};

export default FilterModal;
