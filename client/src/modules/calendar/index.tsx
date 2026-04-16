import React, { useState, useEffect } from "react";
import { View } from "react-native";
import { CalendarToolbar } from "./components/toolbar";
import { CalendarGrid } from "./components/grid";
import { CalendarPickerModal } from "./components/picker-modal";

interface CalendarProps {
  sessionDays: Set<number>;
  onDateChange: (date: Date) => void;
  onDayPress: (day: number) => void;
}

export const Calendar: React.FC<CalendarProps> = ({
  sessionDays,
  onDateChange,
  onDayPress,
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Notify parent when date changes
  useEffect(() => {
    onDateChange(currentDate);
  }, [currentDate]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleConfirmDate = (m: number, y: number) => {
    setCurrentDate(new Date(y, m, 1));
    setShowPicker(false);
  };

  return (
    <View>
      <CalendarToolbar
        month={month}
        year={year}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onShowPicker={() => setShowPicker(true)}
      />

      <CalendarGrid
        year={year}
        month={month}
        sessionDays={sessionDays}
        onDayPress={onDayPress}
      />

      <CalendarPickerModal
        visible={showPicker}
        onClose={() => setShowPicker(false)}
        initialMonth={month}
        initialYear={year}
        onConfirm={handleConfirmDate}
      />
    </View>
  );
};

export * from "./utils";
