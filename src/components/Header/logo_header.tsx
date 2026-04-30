import { FootballPitchIcon, Ticket01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

const LogoHeader = () => {
  return (
    <div className="flex items-center gap-2 flex-col">
      {" "}
      {/* <HugeiconsIcon
        icon={Ticket01Icon}
        size={29}
        // className="activeIcons"
        strokeWidth={1.8}
        className=" transition duration-200"
      /> */}
      <div className="text-base font-normal text-white uppercase">Logo</div>
    </div>
  );
};

export default LogoHeader;
