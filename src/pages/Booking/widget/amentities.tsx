import { AmenitiesData } from "@/constant";
import React from "react";

const Amentities = () => {
  return (
    <div className="space-y-5">
      {" "}
      <div className="flex items-center gap-2 text-white mb-1">
        <h4 className="text-xl font-normal text-white">
          What this place offers
        </h4>
      </div>
      <div className="grid grid-cols-2 gap-2.5  w-full mt-6">
        {AmenitiesData.map((item, index) => (
          <div
            role="button"
            key={index}
            className=" py-3 w-full text-base font-light text-white flex items-center gap-2.5"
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
