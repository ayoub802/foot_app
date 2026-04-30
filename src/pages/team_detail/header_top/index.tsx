import { Location01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

const HeaderTop = () => {
  return (
    <div className="flex items-center justify-between p-4">
      <div className="flex items-center gap-2.5">
        <div className="overflow-hidden w-24 ">
          <img
            src={
              "https://bion-assets-production.s3.amazonaws.com/uploads/clubs/db73fef5-3af9-45cc-95c7-21db35bc12cf/logo.png?v=63866143785"
            }
            alt={"Union Nogueirense F. C."}
            className="w-full h-full object-contain p-1"
          />
        </div>
        <div className="mt-2">
          <h3 className="text-white text-lg">Union Nogueirense F. C.</h3>
          <div className="flex items-center gap-1.5">
            <HugeiconsIcon
              icon={Location01Icon}
              size={15}
              className="text-muted-foreground"
              strokeWidth={1.5}
            />
            <span className="text-sm text-muted-foreground">
              Der Sultan, El Fida
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeaderTop;
