import { Calendar } from "@/components/ui/calendar";
import React, { useEffect, useRef } from "react";

const DateSelection = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const formatDate = (date?: Date) =>
    date
      ? new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
        }).format(date)
      : "Select Date";

  // Handle clicking outside the modal
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsModalOpen(false);
      }
    };

    if (isModalOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isModalOpen]);

  const handleDateClick = () => {
    setIsModalOpen(!isModalOpen);
  };

  const handleDateSelect = (newDate: Date) => {
    setDate(newDate);
  };

  const handleSuggestionSelect = (newDate: Date) => {
    setDate(newDate);
  };

  return (
    <div className="relative w-full" ref={modalRef}>
      <div
        className="flex-1 relative pl-3 cursor-pointer"
        onClick={handleDateClick}
      >
        <label className="text-white text-sm block">When</label>
        <p className="text-gray-400 outline-none text-xs py-1">
          {formatDate(date)}
        </p>
      </div>

      {isModalOpen && (
        <CalendarItem
          selectedDate={date}
          setSelectedDate={handleDateSelect}
          onSuggestionSelect={handleSuggestionSelect}
        />
      )}
    </div>
  );
};

type CalendarItemProps = {
  selectedDate: Date | undefined;
  setSelectedDate: (date: Date) => void;
  onSuggestionSelect: (date: Date) => void;
};

const CalendarItem: React.FC<CalendarItemProps> = ({
  selectedDate,
  setSelectedDate,
  onSuggestionSelect,
}) => {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  const thisWeekStart = new Date(today);
  thisWeekStart.setDate(today.getDate() + 4);
  const thisWeekEnd = new Date(today);
  thisWeekEnd.setDate(today.getDate() + 6);

  const formatDate = (date: Date) =>
    new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(date);

  const formatDateRange = (start: Date, end: Date) =>
    `${formatDate(start)} – ${formatDate(end)}`;

  const date_suggest = [
    {
      id: 1,
      name: "Today",
      date: formatDate(today),
      value: today,
    },
    {
      id: 2,
      name: "Tomorrow",
      date: formatDate(tomorrow),
      value: tomorrow,
    },
    {
      id: 3,
      name: "This Week",
      date: formatDateRange(thisWeekStart, thisWeekEnd),
      value: thisWeekStart, // Could be enhanced for range selection
    },
  ];

  const isActive = (suggestedDate: Date) =>
    selectedDate &&
    suggestedDate.toDateString() === selectedDate.toDateString();

  return (
    <div className="absolute top-full mt-5 w-lg bg-[#202021] pb-6 overflow-hidden border-[#282929] p-3.5 rounded-3xl shadow-xl z-[100] border">
      <div className="grid grid-cols-5 gap-7">
        <div className="col-span-2">
          <div className="flex flex-col gap-5">
            {date_suggest.map((item) => (
              <div
                key={item.id}
                role="button"
                onClick={() => onSuggestionSelect(new Date(item.value))}
                className={`py-6 border ${
                  isActive(item.value)
                    ? "border-white bg-[#2d2d2d]"
                    : "border-[#282929]"
                } text-left pl-3.5 rounded-xl cursor-pointer hover:border-gray-400 transition-colors`}
              >
                <h3 className="text-[15px] text-white text-clip">
                  {item.name}
                </h3>
                <p className="text-[#aaa] text-xs">{item.date}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-3">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border shadow-none w-full bg-transparent border-none text-white"
            classNames={{
              today: "data-[selected=true]:rounded-full ",
              day_button:
                "data-[selected-single=true]:bg-white data-[selected-single=true]:rounded-full data-[selected-single=true]:text-[#222]",
            }}
            captionLayout="label"
          />
        </div>
      </div>
    </div>
  );
};

export default DateSelection;
