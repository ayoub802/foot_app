import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const LastMatches = () => {
  return (
    <Card className="bg-[#202021] h-full border py-4 border-[#2c2c2c]">
      <CardHeader>
        <CardTitle className="text-white text-xl font-normal">
          Last 5 Matches
        </CardTitle>
        <CardDescription className="text-xs">
          January - December 2025
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between px-3.5 py-3 mt-2 bg-[#2a2a2a] rounded-xl">
          <div className="w-10 h-10 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#6A6A6A] text-xs">21.07.2025 01:00</span>
          </div>

          <div className="text-right">
            <h3 className="font-guardians text-green-500 text-sm">
              2<span className="text-green-500 text-[10px] px-1.5">vs</span>1
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-3 mt-2 bg-[#2a2a2a] rounded-xl">
          <div className="w-10 h-10 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#6A6A6A] text-xs">21.07.2025 01:00</span>
          </div>

          <div className="text-right">
            <h3 className="font-guardians text-red-500 text-sm">
              2<span className="text-red-500 text-[10px] px-1.5">vs</span>1
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-3 mt-2 bg-[#2a2a2a] rounded-xl">
          <div className="w-10 h-10 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#6A6A6A] text-xs">21.07.2025 01:00</span>
          </div>

          <div className="text-right">
            <h3 className="font-guardians text-red-500 text-sm">
              2<span className="text-red-500 text-[10px] px-1.5">vs</span>1
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-3 mt-2 bg-[#2a2a2a] rounded-xl">
          <div className="w-10 h-10 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#6A6A6A] text-xs">21.07.2025 01:00</span>
          </div>

          <div className="text-right">
            <h3 className="font-guardians text-yellow-500 text-sm">
              2<span className="text-yellow-500 text-[10px] px-1.5">vs</span>2
            </h3>
          </div>
        </div>

        <div className="flex items-center justify-between px-3.5 py-3 mt-2 bg-[#2a2a2a] rounded-xl">
          <div className="w-10 h-10 overflow-hidden grid place-content-center">
            <img
              src="/Chelsea.png"
              alt="Chelsea Logo"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[#6A6A6A] text-xs">21.07.2025 01:00</span>
          </div>

          <div className="text-right">
            <h3 className="font-guardians text-yellow-500 text-sm">
              2<span className="text-yellow-500 text-[10px] px-1.5">vs</span>2
            </h3>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LastMatches;
