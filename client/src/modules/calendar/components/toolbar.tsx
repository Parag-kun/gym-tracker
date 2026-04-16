import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
} from "lucide-react-native";

import { MONTHS } from "../utils";

interface CalendarToolbarProps {
  month: number;
  year: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onShowPicker: () => void;
}

export const CalendarToolbar: React.FC<CalendarToolbarProps> = ({
  month,
  year,
  onPrevMonth,
  onNextMonth,
  onShowPicker,
}) => {
  return (
    <View className="flex-row items-center justify-between px-6 mb-8">
      {/* Month/Year Label */}
      <TouchableOpacity
        onPress={onShowPicker}
        className="flex-row items-center bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100 flex-1 mr-4"
      >
        <CalendarIcon size={20} color="#4f46e5" />
        <Text className="ml-2 text-lg font-bold text-gray-900">
          {MONTHS[month]} {year}
        </Text>
      </TouchableOpacity>

      {/* Navigation Buttons */}
      <View className="flex-row items-center gap-x-2">
        <TouchableOpacity
          onPress={onPrevMonth}
          className="w-10 h-10 bg-white items-center justify-center rounded-xl shadow-sm border border-gray-100"
        >
          <ChevronLeft size={24} color="#374151" />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={onNextMonth}
          className="w-10 h-10 bg-white items-center justify-center rounded-xl shadow-sm border border-gray-100"
        >
          <ChevronRight size={24} color="#374151" />
        </TouchableOpacity>
      </View>
    </View>
  );
};
