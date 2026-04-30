import React from "react";

import {
  PhysicSolidIcon,
  PitchIcons,
  RulerSolidIcon,
  ViewSolidIcon,
} from "@/constant/icons";
import { TrendingUp } from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";

const Attributes = () => {
  return (
    <div className="grid grid-cols-2 gap-x-12 gap-y-8">
      <TechniqueAttribute />
      <TacticalAttribute />
      <MentalAttribute />
      <PhysicalAttribute />
      <div className="col-span-2">
        <PlayerChart />
      </div>
    </div>
  );
};

const TechniqueAttribute = () => {
  const TechniqueData = [
    { name: "Dribbling", value: 75 },
    { name: "Short Pass", value: 68 },
    { name: "Shooting", value: 72 },
    { name: "Ball control", value: 88 },
    { name: "Finishing", value: 56 },
  ];
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <RulerSolidIcon className="text-[#5E6170] h-5 w-5" />
        <h3 className="text-sm text-clip font-normal text-white">Technique</h3>
      </div>
      <div className="mt-8 grid gap-4">
        {TechniqueData.map((tech, index) => (
          <div key={index} className="flex items-center justify-between ">
            <div className="w-20">
              <span className="text-xs text-[#aaa]">{tech.name}</span>
            </div>
            <div className="w-[60%] bg-[#2d2d2d] rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#e9fa64] h-1.5 rounded-full"
                style={{ width: `${tech.value}%` }}
              />
            </div>
            <span className="text-xs text-white">{tech.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const TacticalAttribute = () => {
  const TactiqueData = [
    { name: "Positioning", value: 82 },
    { name: "Vision", value: 73 },
    { name: "No ball Movement", value: 67 },
  ];
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <PitchIcons className="text-[#5E6170] h-5 w-5 rotate-90" />
        <h3 className="text-sm text-clip font-normal text-white">Tactical</h3>
      </div>
      <div className="mt-8 grid gap-4">
        {TactiqueData.map((tac, index) => (
          <div key={index} className="flex items-center justify-between ">
            <div className="w-28">
              <span className="text-xs text-[#aaa]">{tac.name}</span>
            </div>
            <div className="w-[60%] bg-[#2d2d2d] rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#e9fa64] h-1.5 rounded-full"
                style={{ width: `${tac.value}%` }}
              />
            </div>
            <span className="text-xs text-white">{tac.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
const MentalAttribute = () => {
  const MentalData = [
    { name: "Decision Making", value: 80 },
    { name: "Composure", value: 70 },
    { name: "Leadership", value: 97 },
  ];
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <ViewSolidIcon className="text-[#5E6170] h-5 w-5" />
        <h3 className="text-sm text-clip font-normal text-white">Mental</h3>
      </div>
      <div className="mt-8 grid gap-4">
        {MentalData.map((ment, index) => (
          <div key={index} className="flex items-center justify-between ">
            <div className="w-28">
              <span className="text-xs text-[#aaa]">{ment.name}</span>
            </div>
            <div className="w-[60%] bg-[#2d2d2d] rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#e9fa64] h-1.5 rounded-full"
                style={{ width: `${ment.value}%` }}
              />
            </div>
            <span className="text-xs text-white">{ment.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PhysicalAttribute = () => {
  const PhysicData = [
    { name: "Strength", value: 70 },
    { name: "Speed", value: 37 },
    { name: "Stamina", value: 97 },
    { name: "Agility", value: 27 },
  ];
  return (
    <div>
      <div className="flex items-center gap-1.5">
        <PhysicSolidIcon className="text-[#5E6170] h-5 w-5" />
        <h3 className="text-sm text-clip font-normal text-white">Physical</h3>
      </div>

      <div className="mt-8 grid gap-4">
        {PhysicData.map((phys, index) => (
          <div key={index} className="flex items-center justify-between ">
            <div className="w-28">
              <span className="text-xs text-[#aaa]">{phys.name}</span>
            </div>
            <div className="w-[60%] bg-[#2d2d2d] rounded-full h-1.5 overflow-hidden">
              <div
                className="bg-[#e9fa64] h-1.5 rounded-full"
                style={{ width: `${phys.value}%` }}
              />
            </div>
            <span className="text-xs text-white">{phys.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const PlayerChart = () => {
  const chartData = [
    { month: "Technique", desktop: 186 },
    { month: "Tactical", desktop: 305 },
    { month: "Mental", desktop: 237 },
    { month: "Physicit", desktop: 273 },
    { month: "Game IQ", desktop: 209 },
    { month: "Footwork", desktop: 214 },
  ];
  const chartConfig = {
    desktop: {
      label: "Desktop",
      color: "var(--chart-1)",
    },
  };
  return (
    <Card className="bg-transparent border-transparent shadow-none">
      <CardContent className="pb-0 w-full">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[450px] w-full"
        >
          <RadarChart data={chartData}>
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            <PolarAngleAxis dataKey="month" />
            <PolarGrid />
            <Radar
              dataKey="desktop"
              fill="#e9fa64"
              fillOpacity={0.8}
              dot={{
                r: 5,
                fillOpacity: 1,
              }}
            />
          </RadarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
export default Attributes;
