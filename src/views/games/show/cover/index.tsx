import { LionLogo } from "@/constant/icons";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import MatchDetail from "../details_match";
import Lineup from "../Lineup";
import HeadToHead from "../h2h";
import CommentGame from "../comment";
import StatsGame from "../stats";

const CoverGame = () => {
  return (
    <div>
      <div className="w-full min-h-80 bg-[#29282970] relative">
        <div className="absolute top-1/2 left-1/2 transform -z-10 -translate-x-1/2 -translate-y-2/5 w-full h-full">
          <LionLogo className="w-full h-56 object-contain " />
        </div>
        <div className="absolute top-1/2 left-1/2 transform z-50 grid place-content-center -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <TeamStats />
        </div>
      </div>
      <TabsGame />
    </div>
  );
};

const TeamStats = () => {
  return (
    <div className="flex items-center gap-3 w-full">
      <div className="grid items-center grid-cols-6 w-[600px]">
        <div className="flex flex-col col-span-2 justify-center items-center gap-4">
          <div className="w-20 h-20 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="font-normal text-lg text-white">Chelsea</span>
        </div>
        <div className="grid justify-center items-center col-span-2 gap-2">
          <div>
            <h3 className="text-xs font-medium text-center text-white">
              21.07.2025 01:00
            </h3>
          </div>
          <div className="flex items-center justify-center gap-4">
            <span className="font-medium font-guardians text-center text-2xl text-[#e9fb65]">
              2
            </span>
            <span className="font-bold font-guardians text-center text-lg text-[#e9fb65]">
              vs
            </span>
            <span className="font-medium font-guardians text-center text-2xl text-[#e9fb65]">
              1
            </span>
          </div>

          <div className="mt-2">
            <h3 className="text-center font-medium font-guardians text-[#e9fb65] text-base">
              FullTime
            </h3>
          </div>
        </div>
        <div className="flex flex-col col-span-2  justify-center items-center gap-4">
          <div className="w-20 h-20 overflow-hidden grid place-content-center">
            <img
              src="/Manchester City.png"
              alt="Manchester City Logo"
              className="w-full h-full object-cover"
              fetchPriority="high"
              loading="lazy"
            />
          </div>
          <span className="font-normal text-lg text-white">
            Manchester City
          </span>
        </div>
      </div>
    </div>
  );
};

const TabsGame = () => {
  return (
    <Tabs defaultValue="details" className="">
      <div className="w-full bg-[#232220] shadow-md flex items-center justify-center sticky top-0 z-50">
        <TabsList className="bg-transparent h-12 py-0">
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="details"
          >
            Details
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="lineup"
          >
            Lineup
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="stats"
          >
            Stats
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="comment"
          >
            Comment
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="h2h"
          >
            Head to Head
          </TabsTrigger>
        </TabsList>
      </div>
      <TabsContent value="details">
        <MatchDetail />
      </TabsContent>
      <TabsContent value="lineup">
        <Lineup />
      </TabsContent>
      <TabsContent value="stats">
        <StatsGame />
      </TabsContent>
      <TabsContent value="comment">
        <CommentGame />
      </TabsContent>
      <TabsContent value="h2h">
        <HeadToHead />
      </TabsContent>
    </Tabs>
  );
};

export default CoverGame;
