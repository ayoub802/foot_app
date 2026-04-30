import React from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserIcon,
  //   PositionIcon,
  RulerIcon,
  //   FootstepsIcon,
  //   MapPin02Icon,
  Calendar01Icon,
  Shirt01Icon,
  UserRoadsideIcon,
  City03Icon,
  SecurityCheckIcon,
} from "@hugeicons/core-free-icons";
import { IoFootstepsSharp } from "react-icons/io5";
import { FaStar } from "react-icons/fa6";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const Info = () => {
  return (
    <div className="grid grid-cols-2 gap-10">
      <InfoPersonal />
      <div>
        <RatingReview />
        <CommentReviews />
      </div>
    </div>
  );
};

type InfoRowProps = {
  icon: any;
  label: string;
  value: string;
  has_other_icon?: boolean;
};

const InfoRow: React.FC<InfoRowProps> = ({
  icon: Icon,
  label,
  value,
  has_other_icon = false,
}) => (
  <div>
    <div className="flex items-center gap-2 text-white mb-1">
      {has_other_icon ? (
        Icon
      ) : (
        <HugeiconsIcon
          icon={Icon}
          size={16}
          color="#5E6170"
          strokeWidth={1.5}
        />
      )}
      <h4 className="text-sm font-normal text-white">{label}</h4>
    </div>
    <p className="text-sm text-gray-400 pl-5">{value}</p>
  </div>
);

type RatingBarProps = {
  stars: number;
  percent: number; // % of users who gave this rating (e.g., 70 = 70%)
};

const RatingBar: React.FC<RatingBarProps> = ({ stars, percent }) => (
  <div className="flex items-center gap-3">
    {/* Stars */}
    <div className="flex items-center justify-end gap-1 w-20">
      {Array.from({ length: stars }).map((_, index) => (
        <FaStar key={index} size={12} color="#5E6170" />
      ))}
    </div>

    {/* Progress bar */}
    <div className="w-[10rem] bg-[#2d2d2d] rounded-full h-1 overflow-hidden">
      <div
        className="bg-white h-1.5 rounded-full"
        style={{ width: `${percent}%` }}
      />
    </div>
  </div>
);

const RatingReview: React.FC = () => {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2 text-white mb-1">
        <h4 className="text-lg font-normal text-white">Rating & Review</h4>
      </div>

      {/* Summary and bars */}
      <div className="flex items-end justify-between">
        {/* Total rating */}
        <div>
          <h3 className="text-white font-semibold text-[4.5rem] leading-[100%]">
            4.3
            <span className="text-sm text-[#5E6170] pl-2 font-normal">
              20 Ratings
            </span>
          </h3>
        </div>

        {/* Rating breakdown */}
        <div className="grid gap-1.5">
          <RatingBar stars={5} percent={70} />
          <RatingBar stars={4} percent={50} />
          <RatingBar stars={3} percent={30} />
          <RatingBar stars={2} percent={15} />
          <RatingBar stars={1} percent={5} />
        </div>
      </div>
    </div>
  );
};

const CommentReviews = () => {
  return (
    <div className="mt-7">
      <div className="mb-4">
        <h3 className="text-white text-sm">Most Comment Reviews</h3>
      </div>

      <div>
        <Carousel
          opts={{
            align: "start",
          }}
          orientation="horizontal"
          className="w-full max-w-full"
        >
          <CarouselContent className="h-[200px]">
            {Array.from({ length: 5 }).map((_, index) => (
              <CarouselItem key={index} className="md:basis-2/3">
                <div className="">
                  <Card className="bg-[#2d2d2d] border-none py-3 h-44">
                    <CardContent className="px-4">
                      <div className="mb-2">
                        <h3 className="text-sm text-white text-clip">Roblox</h3>
                      </div>

                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1">
                          {Array.from({ length: 5 }).map((_, index) => (
                            <FaStar key={index} size={10} color="white" />
                          ))}
                        </div>

                        <div className="text-[10px] text-[#aaa] font-[300]">
                          2y ago
                        </div>

                        <div className="w-0.5 h-0.5 rounded-full bg-[#aaa]" />

                        <div className="text-[10px] text-[#aaa] font-[300]">
                          John Doe
                        </div>
                      </div>

                      <div className="mt-2">
                        <p className="font-[300] text-[#aaa] text-[11px] leading-5">
                          Lorem ipsum, dolor sit amet consectetur adipisicing
                          elit. Nemo asperiores ullam, consequuntur pariatur
                          explicabo impedit similique rem magnam id incidunt
                          vero labore reprehenderit nam cumque eum ex,
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </div>
  );
};

const InfoPersonal = () => {
  return (
    <div>
      <div className="mb-7">
        <h4 className="text-lg font-normal text-white">Information Personal</h4>
      </div>
      <div className="space-y-5 pl-2">
        <div className="flex items-center justify-between">
          <InfoRow icon={UserIcon} label="Full Name" value="Younes Ayoub" />
          <div className="w-52">
            <InfoRow
              icon={Calendar01Icon}
              label="Date of Birth"
              value="July 14, 2001"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <InfoRow icon={City03Icon} label="City" value="Casablanca" />
          {/* Playing Info */}
          <div className="w-52">
            <InfoRow
              icon={UserRoadsideIcon}
              label="Main Position"
              value="Attacking Midfielder (AM)"
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <InfoRow icon={Shirt01Icon} label="Shirt Number" value="10" />
          {/* Playing Info */}
          <div className="w-52">
            <InfoRow
              icon={<IoFootstepsSharp color="#5E6170" size={15} />}
              label="Preferred Foot"
              value="Right"
              has_other_icon={true}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <InfoRow icon={RulerIcon} label="Height" value="178 cm" />
          <div className="w-52">
            <InfoRow
              icon={SecurityCheckIcon}
              label="Availability"
              value="Weekends & Evenings"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
