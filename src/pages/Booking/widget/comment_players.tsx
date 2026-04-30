import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FaStar } from "react-icons/fa6";

const CommentPlayers = () => {
  return (
    <Card className="bg-transparent border-transparent shadow-none">
      <CardHeader className="flex items-center gap-3">
        <Avatar className="w-12 h-12">
          <AvatarImage src="https://github.com/leerob.png" alt="@leerob" />
          <AvatarFallback className="bg-[#282929]">LR</AvatarFallback>
        </Avatar>

        <div className="flex flex-col gap-1">
          <h3 className="text-white text-sm">John Deo</h3>
          <span className="text-[#6A6A6A] text-xs">Rabat, Morocco</span>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <FaStar key={index} size={11} color="white" />
            ))}
          </div>

          <div className="w-1 h-1 rounded-full bg-[#aaa]" />
          <div className="text-[11px] text-[#aaa] font-[300]">August 2024</div>

          <div className="w-1 h-1 rounded-full bg-[#aaa]" />

          <div className="text-[11px] text-[#aaa] font-[300]">
            Played a few games
          </div>
        </div>

        <div className="my-4">
          <p className="text-white text-[13px] leading-6 font-normal">
            We had a great time. Mr. Mohamed is a welcoming host. The
            accommodation is clean.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default CommentPlayers;
