import { LionLogo } from "@/constant/icons";

const FixtureTab = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Upcoming matches</h1>
      </div>

      <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl py-6  space-y-4 mt-4">
        <div>
          <LastFiveGames />
        </div>
      </div>
    </div>
  );
};

const LastFiveGames = () => {
  return (
    <div className="px-6 py-1">
      <div className="max-w-lg mx-auto">
        <div className="grid gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className=" cursor-pointer rounded-2xl p-4 grid grid-cols-3 relative"
            >
              <div className="absolute top-12 left-1/2 transform z-0 -translate-x-1/2 -translate-y-2/5 w-full h-full">
                <LionLogo className="w-full h-24 object-contain " />
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 overflow-hidden grid place-content-center">
                  <img
                    src="/Chelsea.png"
                    alt="Chelsea Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-white">Chelsea</span>
              </div>
              <div className="relative z-10 grid place-content-center">
                <div className="grid items-center justify-center gap-2 text-center">
                  <p className="text-sm font-medium text-center text-[#9da0a2]">
                    21.07.2025
                  </p>
                  <span className="text-white text-xl font-guardians">
                    01:00
                  </span>
                  <h3 className="text-sm font-normal text-center text-[#9da0a2]">
                    Omar Fekri Pitch
                  </h3>
                </div>
              </div>
              <div className="flex flex-col justify-end items-center gap-2">
                <div className="w-16 h-16 overflow-hidden grid place-content-center">
                  <img
                    src="/Manchester City.png"
                    alt="Manchester City Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-white">Manchester City</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FixtureTab;
