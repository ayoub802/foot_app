import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Calendar03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function formatDate(date: Date | undefined) {
  if (!date) {
    return "";
  }
  return date.toLocaleDateString("en-US", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}
function isValidDate(date: Date | undefined) {
  if (!date) {
    return false;
  }
  return !isNaN(date.getTime());
}

const GameSetup = () => {
  return (
    <div className="p-2">
      <div className="flex items-start gap-2">
        <div>
          <HugeiconsIcon
            icon={Calendar03Icon}
            size={20}
            color="#5E6170"
            strokeWidth={1.5}
          />
        </div>
        <div className="flex flex-col">
          <h3 className="text-white text-base font-normal text-clip">
            Game Setup
          </h3>
          <p className="text-xs text-[#9194A3]">Set up your match details</p>
        </div>
      </div>

      <div className="space-y-8 mt-4">
        <div className="flex gap-5">
          <DateGame />
          <TimeGame />
        </div>
        <div className="flex gap-5">
          <DurationGame />
          <TypeGame />
        </div>
      </div>
    </div>
  );
};

const DateGame = () => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(new Date("2025-06-01"));
  const [month, setMonth] = useState<Date | undefined>(date);
  const [value, setValue] = useState(formatDate(date));
  return (
    <div className="grid w-full items-center gap-3">
      <Label htmlFor="date" className="text-[#6A6A6A] font-normal">
        Date
      </Label>
      <div className="relative flex gap-2">
        <Input
          id="date"
          value={value}
          placeholder="June 01, 2025"
          className="bg-neutral-800/50 border-neutral-800 text-white pr-10"
          onChange={(e) => {
            const date = new Date(e.target.value);
            setValue(e.target.value);
            if (isValidDate(date)) {
              setDate(date);
              setMonth(date);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setOpen(true);
            }
          }}
        />
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              id="date-picker"
              variant="ghost"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2 hover:bg-transparent hover:text-white text-white"
            >
              <CalendarIcon className="size-4" />
              <span className="sr-only">Select date</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent
            className="w-full bg-[#232323] border-neutral-800 overflow-hidden p-0"
            align="end"
            alignOffset={-8}
            sideOffset={12}
          >
            <Calendar
              mode="single"
              selected={date}
              captionLayout="label"
              month={month}
              onMonthChange={setMonth}
              onSelect={(date) => {
                setDate(date);
                setValue(formatDate(date));
                setOpen(false);
              }}
              className="rounded-md border shadow-none w-full bg-transparent border-none text-white"
              classNames={{
                today: "data-[selected=true]:rounded-full ",
                day_button:
                  "data-[selected-single=true]:bg-white data-[selected-single=true]:rounded-full data-[selected-single=true]:text-[#222]",
              }}
            />
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

const TimeGame = () => {
  return (
    <div className="flex flex-col gap-3 w-full">
      <Label htmlFor="time-picker" className="px-1 text-[#6A6A6A] font-normal">
        Time
      </Label>
      <Input
        type="time"
        id="time-picker"
        step="1"
        defaultValue="10:30:00"
        className="bg-neutral-800/50 border-neutral-800 text-white appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
      />
    </div>
  );
};

const DurationGame = () => {
  return (
    <div className="grid w-full items-center gap-3">
      <Label htmlFor="date" className="text-[#6A6A6A] font-normal">
        Duration
      </Label>
      <Select defaultValue={"60"} value={"60"}>
        <SelectTrigger
          defaultValue={"60"}
          value={"60"}
          className="w-full bg-neutral-800/50 border-neutral-800 text-white"
        >
          <SelectValue placeholder="Select Duration" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="60">60 minutes</SelectItem>
            <SelectItem value="90">90 minutes</SelectItem>
            <SelectItem value="120">120 minutes</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

const TypeGame = () => {
  return (
    <div className="grid w-full items-center gap-3">
      <Label htmlFor="date" className="text-[#6A6A6A] font-normal">
        Match Type
      </Label>
      <Select defaultValue={"5"}>
        <SelectTrigger
          defaultValue={"5"}
          className="w-full bg-neutral-800/50 border-neutral-800 text-white"
        >
          <SelectValue placeholder="Select Type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="5">5v5</SelectItem>
            <SelectItem value="6">6v6</SelectItem>
            <SelectItem value="7">7v7</SelectItem>
            <SelectItem value="8">8v8</SelectItem>
            <SelectItem value="11">11v11</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};

// const FieldLocation = () => {
//     return(

//     )
// }

export default GameSetup;
