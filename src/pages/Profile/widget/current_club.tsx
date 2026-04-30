import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Shield01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type CurrentClubProps = {
  name: string;
  logo: string;
  joined?: string;
  league?: string;
};

const CurrentClub = ({
  name = "Union Nogueirense F. C.",
  logo = "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785",
  joined,
  league,
}: CurrentClubProps) => {
  return (
    <Card className="bg-[#202021] py-4 col-span-1 border-[#282929] hover:brightness-110 gap-2 transition-all w-full">
      <CardHeader className="items-center px-3">
        <CardTitle className="text-[#9194A3] text-xs font-normal flex items-center gap-1.5">
          <HugeiconsIcon icon={Shield01Icon} size={16} strokeWidth={1.5} />
          Current Club
        </CardTitle>
      </CardHeader>
      <CardContent className="px-0 relative">
        <div className="absolute w-40 h-[156px] overflow-hidden -right-0 z-0   -top-7">
          <img src="/Shirt.png" className="w-full h-full object-cover " />
          <div className="absolute w-10 right-5 top-[calc(50%-1.25rem)] text-center text-2xl font-medium font-monument text-[#9194A3]">
            <p>10</p>
          </div>
        </div>

        <div className="relative z-30 pb-3 px-4 pt-2">
          <div className="rounded-md overflow-hidden w-16 h-[4.5rem] ">
            <img
              src={logo}
              alt={name}
              className="w-full h-full object-contain p-1"
            />
          </div>
          <div className="mt-2">
            <h3 className="text-white text-sm">{name}</h3>
            <span className="text-xs text-muted-foreground">
              No pain No gain
            </span>
          </div>
        </div>

        <div className="separatore" />
        <div className="flex justify-between px-4 pt-3">
          <div>
            <p className="text-xs text-center text-muted-foreground">
              Joined {joined}
            </p>
          </div>
          <div>
            <p className="text-xs text-center text-muted-foreground">
              League {league}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrentClub;
