import { TrendingUp } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
export const description = "A bar chart";
const chartData = [
  {
    name: "Achraf",
    avatar: "https://i.pravatar.cc/50?u=achraf",
    goals: 8,
  },
  {
    name: "Youssef",
    avatar: "https://i.pravatar.cc/50?u=youssef",
    goals: 6,
  },
  {
    name: "Hamza",
    avatar: "https://i.pravatar.cc/50?u=hamza",
    goals: 10,
  },
  {
    name: "Omar",
    avatar: "https://i.pravatar.cc/50?u=omar",
    goals: 7,
  },
  {
    name: "Rachid",
    avatar: "https://i.pravatar.cc/50?u=rachid",
    goals: 9,
  },
  {
    name: "Anas",
    avatar: "https://i.pravatar.cc/50?u=anas",
    goals: 4,
  },
];
const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#ffffff",
  },
};

const TopSoccers = () => {
  return (
    <Card className="bg-[#202021] border py-4 border-[#2c2c2c]">
      <CardHeader>
        <CardTitle className="text-white text-xl font-normal">
          Top Soccers
        </CardTitle>
        <CardDescription className="text-xs">
          January - December 2025
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart accessibilityLayer data={chartData}>
            <XAxis
              dataKey="name"
              tickLine={false}
              tickMargin={20}
              axisLine={false}
              tick={({ x, y, payload }) => {
                const player = chartData.find((p) => p.name === payload.value);
                return (
                  <foreignObject x={x - 30} y={y - 20} width={60} height={100}>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                      }}
                    >
                      <img
                        src={player?.avatar}
                        alt={player?.name}
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />
                      {/* <span
                        style={{ fontSize: 10, color: "#aaa", marginTop: 4 }}
                      >
                        {player?.name}
                      </span> */}
                    </div>
                  </foreignObject>
                );
              }}
            />

            <YAxis tickLine={false} tickMargin={10} axisLine={false} />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideLabel
                  className="bg-[#202021]  border-[#2c2c2c]"
                />
              }
            />
            <Bar
              dataKey="goals"
              fill="var(--color-desktop)"
              radius={5}
              barSize={28}
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
      {/* <CardFooter className="flex-col items-start gap-2 text-sm">
        <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="text-muted-foreground leading-none">
          Showing total visitors for the last 6 months
        </div>
      </CardFooter> */}
    </Card>
  );
};

export default TopSoccers;
