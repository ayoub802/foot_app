import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HeaderTop from "./header_top";
import Lineup from "./Lineup";
import SquadTeam from "./squad";
import FixtureTab from "./fixtures";
import StatsTab from "./stats";

const TeamDetails = () => {
  return (
    <div className="container_md mt-4">
      <HeaderTop />
      <div className="my-10">
        <TabsGame />
      </div>
    </div>
  );
};

const TabsGame = () => {
  return (
    <Tabs defaultValue="details" className="">
      <div className="w-full bg-[#232220] shadow-sm overflow-hidden rounded-2xl flex items-center justify-start sticky top-0 z-50">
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
            value="fixtures"
          >
            Fixtures
          </TabsTrigger>
          <TabsTrigger
            className="bg-transparent text-white data-[state=active]:text-[#e9fb65] px-9 data-[state=active]:bg-transparent data-[state=active]:border-b-2 rounded-none cursor-pointer data-[state=active]:border-b-[#e9fb65]"
            value="squad"
          >
            Squad
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="lineup">
        <Lineup />
      </TabsContent>
      <TabsContent value="squad">
        <SquadTeam />
      </TabsContent>
      <TabsContent value="fixtures">
        <FixtureTab />
      </TabsContent>
      <TabsContent value="stats">
        <StatsTab />
      </TabsContent>
    </Tabs>
  );
};

export default TeamDetails;
