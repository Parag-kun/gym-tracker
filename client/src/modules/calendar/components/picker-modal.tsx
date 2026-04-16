import React, { useState, useMemo, useEffect } from "react";
import { View, Text, TouchableOpacity, ScrollView, Modal } from "react-native";

import { MONTHS } from "../utils";

interface CalendarPickerModalProps {
  visible: boolean;
  onClose: () => void;
  initialMonth: number;
  initialYear: number;
  onConfirm: (month: number, year: number) => void;
}

export const CalendarPickerModal: React.FC<CalendarPickerModalProps> = ({
  visible,
  onClose,
  initialMonth,
  initialYear,
  onConfirm,
}) => {
  const [selectedMonth, setSelectedMonth] = useState(initialMonth);
  const [selectedYear, setSelectedYear] = useState(initialYear);

  // Sync internal state when modal opens
  useEffect(() => {
    if (visible) {
      setSelectedMonth(initialMonth);
      setSelectedYear(initialYear);
    }
  }, [visible, initialMonth, initialYear]);

  const years = useMemo(() => {
    const currentYear = new Date().getFullYear();
    const result = [];

    for (let i = currentYear - 10; i <= currentYear + 10; i++) {
      result.push(i);
    }

    return result;
  }, []);

  const handleConfirm = () => {
    onConfirm(selectedMonth, selectedYear);
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={onClose}
        className="flex-1 bg-black/50 justify-center items-center px-6"
      >
        <View className="w-full bg-white rounded-3xl p-6 shadow-2xl">
          <Text className="text-xl font-bold text-gray-900 mb-4 text-center">
            Select Date
          </Text>

          <View className="flex-row h-64 gap-x-4">
            {/* Month List */}
            <View className="flex-1">
              <Text className="font-bold text-gray-400 mb-2 uppercase text-xs">
                Month
              </Text>
              <ScrollView showsVerticalScrollIndicator={false}>
                {MONTHS.map((m, idx) => (
                  <TouchableOpacity
                    key={m}
                    onPress={() => setSelectedMonth(idx)}
                    className={`py-3 px-4 rounded-xl mb-1 ${
                      selectedMonth === idx
                        ? "bg-indigo-50 border border-indigo-100"
                        : "bg-gray-50 border border-transparent"
                    }`}
                  >
                    <Text
                      className={`font-semibold ${
                        selectedMonth === idx
                          ? "text-indigo-600"
                          : "text-gray-600"
                      }`}
                    >
                      {m}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Year List */}
            <View className="flex-1">
              <Text className="font-bold text-gray-400 mb-2 uppercase text-xs">
                Year
              </Text>
              <ScrollView showsVerticalScrollIndicator={false}>
                {years.map((y) => (
                  <TouchableOpacity
                    key={y}
                    onPress={() => setSelectedYear(y)}
                    className={`py-3 px-4 rounded-xl mb-1 ${
                      selectedYear === y
                        ? "bg-indigo-50 border border-indigo-100"
                        : "bg-gray-50 border border-transparent"
                    }`}
                  >
                    <Text
                      className={`font-semibold ${
                        selectedYear === y ? "text-indigo-600" : "text-gray-600"
                      }`}
                    >
                      {y}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleConfirm}
            className="mt-6 w-full h-14 bg-indigo-600 rounded-2xl items-center justify-center shadow-lg shadow-indigo-200"
          >
            <Text className="text-white font-bold text-lg">Confirm</Text>
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
