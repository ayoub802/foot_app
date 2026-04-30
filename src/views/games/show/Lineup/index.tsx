import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PitchField } from "@/constant/icons";
import React from "react";

const Lineup = () => {
  const fieldWidth = 475;
  const fieldHeight = fieldWidth / 0.56;
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div>
        <h1 className="text-white">Match Lineup</h1>
      </div>
      <div className="bg-[#202021] border border-[#2c2c2c] rounded-lg px-6 py-3 space-y-4 mt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-400">4-3-3</span>
          <span className="text-sm text-gray-400 uppercase">formation</span>
          <span className="text-sm text-gray-400">4-4-2</span>
        </div>
      </div>

      <div
        className=" w-full overflow-hidden mt-4"
        style={{ height: `${fieldWidth}px` }}
      >
        <PitchField
          className="overflow-hidden"
          style={{
            width: `${fieldWidth}px`,
            height: `${fieldHeight}px`,
            // marginInline: "auto",
            rotate: "-90deg",
            transformOrigin: `${fieldWidth / 2}px ${fieldWidth / 2}px`,
            willChange: "rotate",
          }}
        />
      </div>

      <div className="bg-[#202021] border border-[#2c2c2c] rounded-lg px-6 py-3 space-y-4 mt-4">
        <h3 className="text-white text-sm">Substitutes</h3>

        <div className="flex justify-between items-center">
          <div className="flex flex-col items-center gap-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center gap-3">
                <Avatar className="rounded-full w-11 h-11">
                  <AvatarImage
                    src="https://github.com/evilrabbit.png"
                    alt="@evilrabbit"
                    className="object-contain w-full h-full"
                  />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>

                <div className="grid gap-0.5">
                  <div className="flex items-center gap-1">
                    <h3 className="text-sm text-white">John Deo</h3>
                    <div className="min-w-6 text-center text-white font-medium rounded-sm bg-green-600 text-[10px]">
                      7.2
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">GK</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center gap-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-row-reverse items-center gap-3"
              >
                <Avatar className="rounded-full w-11 h-11">
                  <AvatarImage
                    src="https://github.com/evilrabbit.png"
                    alt="@evilrabbit"
                    className="object-contain w-full h-full"
                  />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>

                <div className="grid text-right gap-0.5">
                  <div className="flex items-center flex-row-reverse gap-1">
                    <h3 className="text-sm text-white">John Deo</h3>
                    <div className="min-w-6 text-center text-white font-medium rounded-sm bg-green-600 text-[10px]">
                      7.2
                    </div>
                  </div>
                  <span className="text-xs text-gray-400">GK</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lineup;
