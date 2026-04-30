import { BlockSolidIcon } from "@/constant/icons";
import { BlockGameIcon } from "@hugeicons/core-free-icons";
import React, { useState } from "react";
import GameSetup from "./game_setup";

const OrganizeMatch: React.FC = () => {
  return (
    <div className="px-4 py-6">
      <div className="flex items-center gap-2 mb-6">
        <BlockSolidIcon
          icon={BlockGameIcon}
          size={22}
          color="#5E6170"
          strokeWidth={1.5}
        />
        <h1 className="text-base font-medium text-white text-clip ">
          Organize a match with you{" "}
          <span className="text-[#e9fb65] capitalize">friends</span>
        </h1>
      </div>

      <div className="rounded-xl w-full p-4 border-[#282929] border bg-[#202021] max-w-2xl mx-auto">
        <GameSetup />
      </div>
    </div>
  );
};

export default OrganizeMatch;
