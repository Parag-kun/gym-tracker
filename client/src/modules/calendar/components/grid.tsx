import React, { useMemo } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { DAYS } from "../utils";

interface CalendarGridProps {
  year: number;
  month: number;
  sessionDays: Set<number>;
  onDayPress?: (day: number) => void;
}

export const CalendarGrid: React.FC<CalendarGridProps> = ({
  year,
  month,
  sessionDays,
  onDayPress,
}) => {
  const calendarDays = useMemo(() => {
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days = [];
    // Prefix with empty slots for the first week
    for (let i = 0; i < firstDay; i++) {
      days.push(null);
    }
    // Main days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    return days;
  }, [year, month]);

  return (
    <View>
      {/* Weekdays Header */}
      <View className="flex-row px-4 mb-2">
        {DAYS.map((day) => (
          <View key={day} className="flex-1 items-center">
            <Text className="text-gray-400 font-bold text-xs uppercase tracking-wider">
              {day}
            </Text>
          </View>
        ))}
      </View>

      {/* Calendar Grid */}
      <View className="flex-row flex-wrap px-4">
        {calendarDays.map((day, index) => {
          const isToday =
            day === new Date().getDate() &&
            month === new Date().getMonth() &&
            year === new Date().getFullYear();

          return (
            <View key={index} className="w-[14.28%] aspect-square p-1">
              {day !== null && (
                <TouchableOpacity
                  onPress={() => onDayPress?.(day)}
                  activeOpacity={0.7}
                  className={`flex-1 items-center justify-center rounded-2xl border ${
                    isToday
                      ? "bg-indigo-600 border-indigo-600 shadow-md shadow-indigo-200"
                      : "bg-white border-transparent shadow-sm shadow-gray-100"
                  }`}
                >
                  <Text
                    className={`text-lg font-bold ${
                      isToday ? "text-white" : "text-gray-700"
                    }`}
                  >
                    {day}
                  </Text>
                  {sessionDays.has(day) && (
                    <View
                      className={`w-1.5 h-1.5 rounded-full absolute bottom-1.5 ${
                        isToday ? "bg-white/60" : "bg-indigo-600"
                      }`}
                    />
                  )}
                </TouchableOpacity>
              )}
            </View>
          );
        })}
      </View>
    </View>
  );
};
