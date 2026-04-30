import type { CategoryData } from "@/modules/data";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";

interface CategoriesProps {
  category: CategoryData;
}

const Categories: React.FC<CategoriesProps> = ({ category }) => {
  return (
    <>
      <div
        className={`w-full min-h-[3.5rem] h-[4.5rem] bg-[#282929] rounded-[1rem] hover:outline-primary-ground transition duration-250 cursor-pointer overflow-hidden grid place-content-center border-2 border-[#1c1d1b] outline-1 outline-primary-ground/40 relative`}
      >
        <HugeiconsIcon
          icon={category.icon}
          size={30}
          strokeWidth={1.5}
          className="text-white"
        />
      </div>
      <h2 className="mt-2 text-white font-normal text-xs text-center">
        {category.name}
      </h2>
    </>
  );
};

export default Categories;
