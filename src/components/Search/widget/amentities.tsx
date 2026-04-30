import { AmenitiesData } from "@/constant";
import { BubbleTea02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

const Amentities = () => {
  return (
    <div className="mt-8">
      {" "}
      <label className="flex items-center gap-2 text-base text-clip tracking-wide font-normal text-white mb-4">
        <HugeiconsIcon icon={BubbleTea02Icon} size={25} strokeWidth={1.5} />
        Amenities
      </label>
      <div className="flex items-center gap-2.5 flex-wrap w-full mt-6">
        {AmenitiesData.map((item, index) => (
          <div
            role="button"
            key={index}
            className="border px-5 py-3 text-sm text-white border-[#282929] rounded-full flex items-center gap-2.5 cursor-pointer"
          >
            <div>{item.icon}</div>
            {item.label}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Amentities;
