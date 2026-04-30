import React from "react";

const HeadToHead = () => {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Head To Head Details</h1>
      </div>

      <div className="bg-[#202021] border border-[#2c2c2c] rounded-xl py-6  space-y-4 mt-4">
        <div className="max-w-lg mx-auto">
          <div className="grid grid-cols-7 gap-8">
            <div className="flex flex-col col-span-2 justify-center items-center gap-2">
              <div className="w-16 h-16 overflow-hidden grid place-content-center">
                <img
                  src="/Chelsea.png"
                  alt="Chelsea Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-normal text-sm text-center text-white">
                Chelsea
              </span>
            </div>
            <div className="col-span-3 grid place-content-center">
              <div className="flex flex-1 justify-center">
                <div className="flex flex-col text-center justify-center mx-5">
                  <h3 className="text-3xl font-light text-white font-guardians">
                    2
                  </h3>
                  <span className="text-sm text-[#9da0a2]">Wins</span>
                </div>

                <div className="h-6 w-0.5 mt-1.5 border-r border-[#9da0a2] inline-block" />
                <div className="flex flex-col text-center justify-center mx-5">
                  <h3 className="text-3xl font-light text-white font-guardians">
                    0
                  </h3>
                  <span className="text-sm text-[#9da0a2]">Draws</span>
                </div>

                <div className="h-6 w-0.5 mt-1.5 border-r border-[#9da0a2] inline-block" />
                <div className="flex flex-col text-center justify-center mx-5">
                  <h3 className="text-3xl font-light text-white font-guardians">
                    1
                  </h3>
                  <span className="text-sm text-[#9da0a2]">Wins</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col col-span-2 justify-center items-center gap-2">
              <div className="w-16 h-16 overflow-hidden grid place-content-center">
                <img
                  src="/Manchester City.png"
                  alt="Manchester City Logo"
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  loading="lazy"
                />
              </div>
              <span className="font-normal text-sm text-center text-white">
                Manchester City
              </span>
            </div>
          </div>
        </div>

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
      <h2 className="text-white text-sm mb-4">Last 5 Games</h2>
      <div className="max-w-lg mx-auto">
        <div className="grid gap-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="bg-[#2a2a2a] cursor-pointer rounded-2xl p-4 grid grid-cols-3"
            >
              <div className="flex  items-center gap-2">
                <div className="w-9 h-9 overflow-hidden grid place-content-center">
                  <img
                    src="/Chelsea.png"
                    alt="Chelsea Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-xs text-white">Chelsea</span>
              </div>
              <div className=" grid place-content-center">
                <div className="grid items-center justify-center gap-2 text-center">
                  <p className="text-[10px] font-medium text-center text-[#9da0a2]">
                    21.07.2025 01:00
                  </p>
                  <span className="text-white font-guardians">2 vs 1</span>
                  <h3 className="text-[10px] font-normal text-center text-[#9da0a2]">
                    Omar Fekri Pitch
                  </h3>
                </div>
              </div>
              <div className="flex justify-end items-center gap-2">
                <span className="text-xs text-white">Manchester City</span>
                <div className="w-9 h-9 overflow-hidden grid place-content-center">
                  <img
                    src="/Manchester City.png"
                    alt="Manchester City Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HeadToHead;
