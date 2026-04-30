import { Slider } from "@/components/ui/slider";
import React, { useEffect, useRef, useState } from "react";

interface PriceRangeSliderProps {
  min?: number;
  max?: number;
  step?: number;
  onChange?: (range: [number, number]) => void;
}
const PriceRange = ({
  min = 0,
  max = 1000,
  step = 10,
  onChange,
}: PriceRangeSliderProps) => {
  const [range, setRange] = useState<[number, number]>([min, max]);

  const handleChange = (value: [number, number]) => {
    setRange(value);
    onChange?.(value);
  };
  return (
    <div className="w-full max-w-full mt-10">
      <Slider
        min={min}
        max={max}
        step={step}
        defaultValue={range}
        value={range}
        onValueChange={handleChange}
        className="w-full"
      />
      <div className="flex justify-between text-sm mt-7">
        <div className="flex items-center flex-col gap-2">
          <h2 className="text-sm text-[#aaa]">Minimum</h2>
          <div className="border border-[#282929] px-7 py-3.5 text-base text-white font-normal rounded-3xl">
            {range[0]} DH
          </div>
        </div>
        <div className="flex items-center flex-col gap-2">
          <h2 className="text-sm text-[#aaa]">Maximum</h2>
          <div className="border border-[#282929] px-7 py-3.5 text-base text-white font-normal rounded-3xl">
            {range[1]} DH
          </div>
        </div>
      </div>
    </div>
  );
};

export default PriceRange;
