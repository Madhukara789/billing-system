import React, { useState, useRef, useEffect } from "react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import { FaCalendarAlt } from "react-icons/fa";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

const DateRangePickerPopup = () => {
  const [showPicker, setShowPicker] = useState(false);
  const [range, setRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);

  const pickerRef = useRef();

  // Close picker when clicking outside
  const handleClickOutside = (e) => {
    if (pickerRef.current && !pickerRef.current.contains(e.target)) {
      setShowPicker(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleRangeChange = (item) => {
    setRange([item.selection]);
    if (item.selection.startDate && item.selection.endDate) {
      setShowPicker(false);
    }
  };

  const displayText = range[0].startDate && range[0].endDate
    ? `${format(range[0].startDate, "dd MMM yyyy")} - ${format(range[0].endDate, "dd MMM yyyy")}`
    : "-------select date---------";

  return (
    <div className="relative inline-block" ref={pickerRef}>
      <div
        onClick={() => setShowPicker((prev) => !prev)}
        className="flex items-center gap-2 p-2 border border-[#cd9a50]  rounded cursor-pointer"
      >
        <FaCalendarAlt color="#cd9a50" />
        <span className={` ${range[0].startDate && range[0].endDate ? 'text-[#614119]':'text-[#927d64]' } font-semibold`}>
          {displayText}
        </span>
      </div>

      {showPicker && (
        <div className="absolute z-10 mt-2 -left-12 shadow-lg">
          <DateRange
            editableDateInputs={true}
            onChange={handleRangeChange}
            moveRangeOnFirstSelection={false}
            ranges={range}
          />
        </div>
      )}
    </div>
  );
};

export default DateRangePickerPopup;
