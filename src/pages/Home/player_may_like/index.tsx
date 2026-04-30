import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import PlayerCard from "@/pages/Players/widget/player_card";
import { ArrowRight02Icon, FootballIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const PlayerMayLike = () => {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <HugeiconsIcon
            icon={FootballIcon}
            size={20}
            color="white"
            // className="activeIcons"
            strokeWidth={1.2}
            className=" transition duration-200 rotate-45"
          />
          <h3 className="text-clip text-white text-sm tracking-wider font-normal leading-[100%]">
            Players you may like
          </h3>
        </div>
        <div
          role="button"
          tabIndex={0}
          className="flex items-center gap-1.5 cursor-pointer"
        >
          <span className="text-[#e9fb65] text-xs">View more</span>
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            size={20}
            color="#e9fb65"
            strokeWidth={1.5}
          />
        </div>
      </div>
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full max-w-full "
      >
        <CarouselContent className="pl-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
              <div className="p-1">
                <PlayerCard />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default PlayerMayLike;
