import { languageRegion } from "@/constant";
import React from "react";

interface languageProps {
  code: string;
  name: string;
  region: string;
  selected: boolean;
}
const MultiLanguage = () => {
  return (
    <div className="grid grid-cols-3 gap-4 mt-4">
      {languageRegion.map((item, index) => (
        <LanguageItem key={index} {...item} />
      ))}
    </div>
  );
};

const LanguageItem: React.FC<languageProps> = ({
  code,
  name,
  region,
  selected,
}) => {
  return (
    <div
      className={`py-2.5 px-3.5 w-full text-sm text-white border-[1.5px] ${
        selected
          ? "border-[#323430] bg-[#282929]"
          : "border-transparent bg-transparent"
      } transition-colors hover:bg-[#282929] cursor-pointer duration-500 rounded-md`}
    >
      <h3>{name}</h3>
      <p className="text-[#989898] font-normal text-xs">{region}</p>
    </div>
  );
};

export default MultiLanguage;
