import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Attributes from "./attributes";
import Info from "./info";
import Statistics from "./statistics";

const Information = () => {
  return (
    <div className="w-full bg-[#202021] py-4 col-span-1 border-[#282929] border rounded-2xl">
      <Tabs defaultValue="informations">
        <TabsList className="bg-transparent px-4 ">
          <TabsTrigger
            value="informations"
            className="data-[state=active]:bg-[#16171f] data-[state=active]:text-[#9194A3] text-[#9194A3] transition-all duration-400 uppercase text-xs font-normal cursor-pointer px-4 py-4.5 rounded-lg"
          >
            Informations
          </TabsTrigger>
          <TabsTrigger
            value="attributes"
            className="data-[state=active]:bg-[#16171f] data-[state=active]:text-[#9194A3] text-[#9194A3] transition-all duration-400 uppercase text-xs font-normal cursor-pointer px-4 py-4.5 rounded-lg"
          >
            Attributes
          </TabsTrigger>
          <TabsTrigger
            value="statistics"
            className="data-[state=active]:bg-[#16171f] data-[state=active]:text-[#9194A3] text-[#9194A3] transition-all duration-400 uppercase text-xs font-normal cursor-pointer px-4 py-4.5 rounded-lg"
          >
            Statistics
          </TabsTrigger>
          <TabsTrigger
            value="highlights"
            className="data-[state=active]:bg-[#16171f] data-[state=active]:text-[#9194A3] text-[#9194A3] transition-all duration-400 uppercase text-xs font-normal cursor-pointer px-4 py-4.5 rounded-lg"
          >
            highlights
          </TabsTrigger>
        </TabsList>
        <Separator className="w-full my-2 bg-[#252730]" />
        <TabsContent value="informations" className="px-5 pt-4">
          <Info />
        </TabsContent>
        <TabsContent value="attributes" className="px-5 pt-4">
          <Attributes />
        </TabsContent>
        <TabsContent value="statistics" className="px-5 pt-4">
          <Statistics />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Information;
