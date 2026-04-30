import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { PitchIcons } from "@/constant/icons";
import {
  Calendar03Icon,
  FootballIcon,
  Ticket02Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronDownIcon } from "lucide-react";
import React from "react";

const BookingSide = () => {
  const [selectedCapacity, setSelectedCapacity] = React.useState("");
  const [selectedPitch, setSelectedPitch] = React.useState("");
  const [selectedDate, setSelectedDate] = React.useState(undefined);
  const [selectedTime, setSelectedTime] = React.useState("");

  // Check if all prerequisites are selected to show time availability
  const showTimeAvailability =
    selectedCapacity && selectedPitch && selectedDate;

  // Check if booking can be completed
  const canBook = showTimeAvailability && selectedTime;

  return (
    <Card className="border-[#282929] gap-3 bg-[#28292960] w-full">
      <CardHeader className="pb-0">
        <div className="flex justify-between items-center">
          <div className="text-right flex items-end gap-2">
            <div className="text-2xl font-medium leading-[100%] text-white">
              150.00 DH
            </div>
            <div className="text-sm text-gray-400">for hour</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-0 space-y-6">
        <PitchCapacity
          selectedCapacity={selectedCapacity}
          onCapacitySelect={setSelectedCapacity}
        />
        <PitchSelector
          selectedPitch={selectedPitch}
          onPitchSelect={setSelectedPitch}
        />
        <DateBooking date={selectedDate} onDateSelect={setSelectedDate} />
        {showTimeAvailability && (
          <TimeAvailability
            selectedTime={selectedTime}
            onTimeSelect={setSelectedTime}
            capacity={selectedCapacity}
            pitch={selectedPitch}
            date={selectedDate}
          />
        )}
        <button
          className={`w-full h-14 flex items-center max-w-xs mx-auto justify-center gap-1.5 text-primary-text-ground rounded-2xl ${
            canBook
              ? "bg-primary-ground hover:bg-primary-ground/90 cursor-pointer "
              : "bg-primary-ground/20 cursor-not-allowed"
          } transition-colors`}
          disabled={!canBook}
        >
          <div>
            <HugeiconsIcon
              icon={Ticket02Icon}
              size={22}
              color="#000000"
              strokeWidth={1.5}
            />
          </div>
          <span className="text-base font-medium">Reserve</span>
        </button>
      </CardContent>
    </Card>
  );
};

const TimeAvailability = ({
  selectedTime,
  onTimeSelect,
  capacity,
  pitch,
  date,
}: any) => {
  // Mock available time slots - in real app, this would come from API based on capacity, pitch, and date
  const availableTimeSlots = [
    { time: "08:00 - 09:00", available: true },
    { time: "09:00 - 10:00", available: true },
    { time: "10:00 - 11:00", available: false },
    { time: "11:00 - 12:00", available: true },
    { time: "12:00 - 13:00", available: false },
    { time: "13:00 - 14:00", available: true },
    { time: "14:00 - 15:00", available: true },
    { time: "15:00 - 16:00", available: false },
    { time: "16:00 - 17:00", available: true },
    { time: "17:00 - 18:00", available: true },
    { time: "18:00 - 19:00", available: true },
    { time: "19:00 - 20:00", available: false },
    { time: "20:00 - 21:00", available: true },
    { time: "21:00 - 22:00", available: true },
  ];

  return (
    <div className="animate-in slide-in-from-top-2 duration-300">
      <Label
        htmlFor="time"
        className="px-1 text-white font-normal flex items-center gap-2 mb-4"
      >
        <HugeiconsIcon
          icon={Clock01Icon}
          size={20}
          color="#5E6170"
          strokeWidth={1.5}
        />
        Available Times
        <span className="text-xs text-[#6A6A6A] leading-0">select one</span>
      </Label>

      <div className="grid grid-cols-2 gap-2">
        {availableTimeSlots.map((slot, index) => (
          <button
            key={index}
            onClick={() => slot.available && onTimeSelect(slot.time)}
            disabled={!slot.available}
            className={`
              w-full min-h-16 cursor-pointer px-3 py-2 rounded-xl border transition-all duration-200
              ${
                slot.available
                  ? selectedTime === slot.time
                    ? "bg-primary-ground text-black border-primary-ground"
                    : "bg-[#1c1c1a] text-white border-[#282929] hover:border-[#404040] hover:bg-[#252525]"
                  : "bg-[#151515] text-[#4A4A4A] border-[#1a1a1a] cursor-not-allowed"
              }
            `}
          >
            <span className="text-sm font-medium">{slot.time}</span>
            {!slot.available && (
              <div className="text-xs text-[#4A4A4A] mt-1">Booked</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

const DateBooking = ({ date, onDateSelect }: any) => {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="flex flex-col gap-3 mt-2">
      <Label
        htmlFor="date"
        className="px-1 text-white font-normal flex items-center gap-2"
      >
        <HugeiconsIcon
          icon={Calendar03Icon}
          size={20}
          color="#5E6170"
          strokeWidth={1.5}
        />
        <span className="text-xs tracking-wide">
          Select the date to show the available dates
        </span>
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            id="date"
            className="w-full h-14 rounded-4xl bg-[#1c1c1a] text-white !px-5 hover:bg-[#1c1c1a] hover:text-white border-[#282929] justify-between font-normal"
          >
            <div className="flex items-center gap-3">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={30}
                color="#5E6170"
                strokeWidth={1.5}
              />
              {date ? date.toLocaleDateString() : "Select date"}
            </div>
            <ChevronDownIcon />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          className="w-auto bg-[#1c1c1a] border-[#282929] overflow-hidden p-0"
          align="center"
        >
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              onDateSelect(date);
              setOpen(false);
            }}
            className="rounded-md border shadow-none w-sm mx-auto bg-transparent border-none text-white"
            classNames={{
              today: "data-[selected=true]:rounded-full ",
              day_button:
                "data-[selected-single=true]:bg-white data-[selected-single=true]:rounded-full data-[selected-single=true]:text-[#222]",
            }}
            captionLayout="label"
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

const PitchCapacity = ({ selectedCapacity, onCapacitySelect }: any) => {
  const capacities = [
    { id: "5v5", label: "5v5", players: "10 players" },
    { id: "7v7", label: "7v7", players: "14 players" },
    { id: "11v11", label: "11v11", players: "22 players" },
  ];

  return (
    <div>
      <Label
        htmlFor="capacity"
        className="px-1 text-white font-normal flex items-center gap-2"
      >
        <HugeiconsIcon
          icon={FootballIcon}
          size={20}
          color="#5E6170"
          strokeWidth={1.5}
        />
        Pitch Capacity{" "}
        <span className="text-xs text-[#6A6A6A] leading-0">select one</span>
      </Label>

      <div className="flex items-center flex-col gap-2">
        <div className="grid grid-cols-3 w-full items-center mt-4 gap-2">
          {capacities.map((capacity) => (
            <button
              key={capacity.id}
              onClick={() => onCapacitySelect(capacity.id)}
              className={`
                w-full min-h-20 py-4 gap-2 flex flex-col items-center justify-center cursor-pointer rounded-xl !px-5 transition-all duration-200
                ${
                  selectedCapacity === capacity.id
                    ? "bg-primary-ground text-black border-primary-ground border-2"
                    : "bg-[#1c1c1a] hover:bg-[#252525] hover:text-white border-[#282929] border"
                }
              `}
            >
              <div>
                <h3
                  className={`text-center font-normal text-sm ${
                    selectedCapacity === capacity.id
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  {capacity.label}
                </h3>
                <span
                  className={`text-xs text-center ${
                    selectedCapacity === capacity.id
                      ? "text-black/70"
                      : "text-[#6A6A6A]"
                  }`}
                >
                  {capacity.players}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

const PitchSelector = ({ selectedPitch, onPitchSelect }: any) => {
  const pitches = ["Pitch 1", "Pitch 2", "Pitch 3"];

  return (
    <div>
      <Label
        htmlFor="pitch"
        className="px-1 text-white font-normal flex items-center gap-2"
      >
        <PitchIcons className="text-[#5E6170] h-5 w-5 -rotate-45" />
        Pitch{" "}
        <span className="text-xs text-[#6A6A6A] leading-0">select one</span>
      </Label>

      <div className="flex items-center flex-col gap-2">
        <div className="grid grid-cols-3 w-full items-center mt-4 gap-2">
          {pitches.map((pitch) => (
            <button
              key={pitch}
              onClick={() => onPitchSelect(pitch)}
              className={`
                w-full min-h-16 gap-2 flex flex-col items-center justify-center cursor-pointer rounded-xl !px-5 transition-all duration-200
                ${
                  selectedPitch === pitch
                    ? "bg-primary-ground text-black border-primary-ground border-2"
                    : "bg-[#1c1c1a] hover:bg-[#252525] hover:text-white border-[#282929] border"
                }
              `}
            >
              <div>
                <h3
                  className={`text-center font-normal text-xs ${
                    selectedPitch === pitch ? "text-black" : "text-white"
                  }`}
                >
                  {pitch}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BookingSide;
