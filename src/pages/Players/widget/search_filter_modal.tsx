import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { X, Filter, RotateCcw } from "lucide-react";

// Types for filter options
type Position = "GK" | "DEF" | "MID" | "FWD";
type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Professional";
type AgeGroup = "U12" | "U15" | "U18" | "18-25" | "25-30" | "30-35" | "35+";
type Availability = "Free Agent" | "Team Player";

interface FilterState {
  positions: Position[];
  skillLevel: SkillLevel | null;
  city: string;
  ageGroups: AgeGroup[];
  availability: Availability | null;
}

const FilterPlayersModal = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    positions: [],
    skillLevel: null,
    city: "",
    ageGroups: [],
    availability: null,
  });

  // Filter options
  const positions: Position[] = ["GK", "DEF", "MID", "FWD"];
  const skillLevels: SkillLevel[] = [
    "Beginner",
    "Intermediate",
    "Advanced",
    "Professional",
  ];
  const ageGroups: AgeGroup[] = [
    "U12",
    "U15",
    "U18",
    "18-25",
    "25-30",
    "30-35",
    "35+",
  ];
  const availabilityOptions: Availability[] = ["Free Agent", "Team Player"];
  const cities = [
    "Casablanca",
    "Rabat",
    "Marrakech",
    "Fes",
    "Tangier",
    "Agadir",
    "Meknes",
    "Oujda",
  ];

  // Handler functions
  const handlePositionChange = (position: Position, checked: boolean) => {
    setFilters((prev) => ({
      ...prev,
      positions: checked
        ? [...prev.positions, position]
        : prev.positions.filter((p) => p !== position),
    }));
  };

  const handleAgeGroupChange = (ageGroup: AgeGroup, checked: boolean) => {
    setFilters((prev) => ({
      ...prev,
      ageGroups: checked
        ? [...prev.ageGroups, ageGroup]
        : prev.ageGroups.filter((ag) => ag !== ageGroup),
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      positions: [],
      skillLevel: null,
      city: "",
      ageGroups: [],
      availability: null,
    });
  };

  const getActiveFiltersCount = () => {
    return (
      filters.positions.length +
      filters.ageGroups.length +
      (filters.skillLevel ? 1 : 0) +
      (filters.city ? 1 : 0) +
      (filters.availability ? 1 : 0)
    );
  };

  const handleApplyFilters = () => {
    console.log("Applied filters:", filters);
    // Here you would typically pass the filters to a parent component or API
  };

  if (!isOpen) return null;

  return (
    <ScrollArea className="h-[35rem]">
      <div className="space-y-6">
        {/* Position Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-white">Position</Label>
          <div className="grid grid-cols-4 gap-3">
            {positions.map((position) => (
              <div key={position} className="flex items-center space-x-2">
                <Checkbox
                  id={position}
                  checked={filters.positions.includes(position)}
                  onCheckedChange={(checked) =>
                    handlePositionChange(position, checked as boolean)
                  }
                />
                <Label
                  htmlFor={position}
                  className="text-sm text-white cursor-pointer"
                >
                  {position}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none" />

        {/* Skill Level Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-white">
            Skill Level / Tier
          </Label>
          <Select
            value={filters.skillLevel || ""}
            onValueChange={(value: any) =>
              setFilters((prev) => ({
                ...prev,
                skillLevel: value as SkillLevel,
              }))
            }
          >
            <SelectTrigger className="w-full border-[#ffffff1a] text-white">
              <SelectValue
                placeholder="Select skill level"
                className="text-white"
              />
            </SelectTrigger>
            <SelectContent>
              {skillLevels.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none" />

        {/* City/Region Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-white">
            City / Region
          </Label>
          <Select
            value={filters.city}
            onValueChange={(value: any) =>
              setFilters((prev) => ({ ...prev, city: value }))
            }
          >
            <SelectTrigger className="w-full border-[#ffffff1a] text-white">
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none" />

        {/* Age Group Filter */}
        <div className="space-y-5">
          <Label className="text-sm font-medium text-white">Age Group</Label>
          <div className="grid grid-cols-4 gap-3">
            {ageGroups.map((ageGroup) => (
              <div key={ageGroup} className="flex items-center space-x-2">
                <Checkbox
                  id={ageGroup}
                  checked={filters.ageGroups.includes(ageGroup)}
                  onCheckedChange={(checked) =>
                    handleAgeGroupChange(ageGroup, checked as boolean)
                  }
                />
                <Label
                  htmlFor={ageGroup}
                  className="text-xs cursor-pointer text-white font-light"
                >
                  {ageGroup}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-[#ffffff1a] shadow-none" />

        {/* Availability Filter */}
        <div className="space-y-3">
          <Label className="text-sm font-medium text-white">Availability</Label>
          <Select
            value={filters.availability || ""}
            onValueChange={(value: any) =>
              setFilters((prev) => ({
                ...prev,
                availability: value as Availability,
              }))
            }
          >
            <SelectTrigger className="w-full border-[#ffffff1a] text-white">
              <SelectValue placeholder="Select availability" />
            </SelectTrigger>
            <SelectContent>
              {availabilityOptions.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </ScrollArea>
  );
};
//   {/* Footer */}
//   <div className="flex items-center justify-between p-4 border-t bg-gray-50">
//     <Button
//       variant="outline"
//       size="sm"
//       onClick={clearAllFilters}
//       className="flex items-center gap-2"
//     >
//       <RotateCcw className="h-4 w-4" />
//       Clear All
//     </Button>
//     <div className="flex gap-2">
//       <Button variant="outline" onClick={() => setIsOpen(false)}>
//         Cancel
//       </Button>
//       <Button onClick={handleApplyFilters}>Apply Filters</Button>
//     </div>
//   </div>

export default FilterPlayersModal;
