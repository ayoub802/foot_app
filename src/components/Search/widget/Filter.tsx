import React from "react";
import { Button } from "../../ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { FilterHorizontalIcon } from "@hugeicons/core-free-icons";
import { useDialog } from "@/context";
import FilterModal from "./filter_modal";

const Filter = () => {
  const { openDialog } = useDialog();

  const handleClick = () => {
    openDialog(<FilterModal />, "Filters");
  };
  return (
    <div>
      <Button
        className="h-10 w-32 flex rounded-2xl hover:bg-primary-ground items-center gap-2 bg-primary-ground"
        onClick={handleClick}
      >
        <HugeiconsIcon
          icon={FilterHorizontalIcon}
          //   size={70}
          className="w-40 text-3xl h-40"
          color="#000000"
          strokeWidth={1.5}
        />
        <span className="text-primary-text-ground">Filter</span>
      </Button>
    </div>
  );
};

export default Filter;
