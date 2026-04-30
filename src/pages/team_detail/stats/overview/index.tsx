import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import React from "react";

const Overview = () => {
  return (
    <div className="my-8">
      <div className="grid grid-cols-4 gap-3.5">
        <MatchPlayCard />
        <MatchWinsCard />
        <DrawsCard />
        <LosesCard />
      </div>
    </div>
  );
};

const MatchPlayCard = () => {
  return (
    <Card className="bg-[#202021] border py-4 h-32 border-[#2c2c2c]">
      <CardHeader>
        <CardDescription className="text-blue-500 text-lg">
          Match Play
        </CardDescription>
        {/* <CardTitle className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          1,250.00
        </CardTitle> */}
        <CardAction>
          <Badge variant="outline" className="border-[#2c2c2c] text-white">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <h3 className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          {" "}
          1,250.00
        </h3>
      </CardContent>
    </Card>
  );
};

const MatchWinsCard = () => {
  return (
    <Card className="bg-[#202021] border py-4 h-32 border-[#2c2c2c]">
      <CardHeader>
        <CardDescription className="text-green-500 text-lg">
          Wins
        </CardDescription>
        {/* <CardTitle className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          1,250.00
        </CardTitle> */}
        <CardAction>
          <Badge variant="outline" className="border-[#2c2c2c] text-white">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <h3 className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          {" "}
          1,250.00
        </h3>
      </CardContent>
    </Card>
  );
};

const DrawsCard = () => {
  return (
    <Card className="bg-[#202021] border py-4 h-32 border-[#2c2c2c]">
      <CardHeader>
        <CardDescription className="text-yellow-500 text-lg">
          Draws
        </CardDescription>
        {/* <CardTitle className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          1,250.00
        </CardTitle> */}
        <CardAction>
          <Badge variant="outline" className="border-[#2c2c2c] text-white">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <h3 className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          {" "}
          1,250.00
        </h3>
      </CardContent>
    </Card>
  );
};

const LosesCard = () => {
  return (
    <Card className="bg-[#202021] border py-4 h-32 border-[#2c2c2c]">
      <CardHeader>
        <CardDescription className="text-red-500 text-lg">
          Loses
        </CardDescription>
        {/* <CardTitle className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          1,250.00
        </CardTitle> */}
        <CardAction>
          <Badge variant="outline" className="border-[#2c2c2c] text-white">
            <TrendingUp />
            +12.5%
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <h3 className="text-2xl font-medium tabular-nums @[250px]/card:text-3xl text-white">
          {" "}
          1,250.00
        </h3>
      </CardContent>
    </Card>
  );
};

export default Overview;
