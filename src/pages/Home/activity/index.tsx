import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { HugeiconsIcon } from "@hugeicons/react";
import { FootballIcon } from "@hugeicons/core-free-icons";
import GameCard from "@/components/cards/GameCard";

const ActivityFeed = () => {
  return (
    <aside>
      <Card className="bg-[#282929] shadow-none border-[#323430] py-4 gap-3 ">
        <CardHeader className="items-center px-3">
          <CardTitle className="text-white text-[15px] font-normal flex items-center gap-1.5">
            <HugeiconsIcon
              icon={FootballIcon}
              size={18}
              color="#fff"
              strokeWidth={1.5}
            />
            Upcoming Match
          </CardTitle>
          <CardAction className="text-[#e9fb65] text-xs self-center justify-self-center">
            View More
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-2 px-3 max-w-full w-full mx-auto">
          {/* <Carousel
            opts={{
              align: "start",
            }}
            orientation="horizontal"
            className=""
          >
            <CarouselContent className="-mt-1 h-full"> */}
          {Array.from({ length: 4 }).map((_, index) => (
            // <CarouselItem key={index} className="pt-1 md:basis-1/3">
            <GameCard key={index} />
            // </CarouselItem>
          ))}
          {/* </CarouselContent>
            <CarouselPrevious className="bg-primary-ground hover:bg-primary-ground border-primary-text-ground" />
            <CarouselNext className="bg-primary-ground hover:bg-primary-ground border-primary-text-ground" />
          </Carousel> */}
        </CardContent>
      </Card>
    </aside>
  );
};

export default ActivityFeed;
