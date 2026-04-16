import React, { useMemo, useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { X, Search, Plus } from "lucide-react-native";

import { useWorkoutsQuery } from "@/modules/workouts/query";
import { Workout } from "@/modules/workouts/interfaces";

interface WorkoutPickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (workout: { id: number; name: string }) => void;
  excludeIds?: number[];
}

export default function WorkoutPickerModal({
  isVisible,
  onClose,
  onSelect,
  excludeIds = [],
}: WorkoutPickerModalProps) {
  const { data: workouts } = useWorkoutsQuery();
  const [searchQuery, setSearchQuery] = useState("");

  const activeWorkouts = useMemo(() => {
    return workouts?.filter((w: Workout) => w.status === "ACTIVE") || [];
  }, [workouts]);

  const filteredWorkouts = useMemo(() => {
    return activeWorkouts.filter(
      (w) =>
        w.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !excludeIds.includes(w.id),
    );
  }, [activeWorkouts, searchQuery, excludeIds]);

  const handleSelect = (workout: { id: number; name: string }) => {
    onSelect(workout);
    setSearchQuery("");
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View className="flex-1 bg-black/60">
        <SafeAreaView className="flex-1 mt-10 bg-gray-50 rounded-t-[40px] overflow-hidden">
          {/* Header */}
          <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
            <TouchableOpacity onPress={onClose} className="p-2">
              <X size={24} color="#374151" />
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-900">Pick Workout</Text>
            <View className="w-10" />
          </View>

          <View className="flex-1 px-6 pt-6">
            <View className="flex-row items-center bg-white rounded-2xl px-4 py-2 mb-6 border border-gray-100 shadow-sm">
              <Search size={18} color="#9ca3af" />
              <TextInput
                className="flex-1 ml-2 text-gray-900 h-10"
                placeholder="Search workout..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                autoFocus
              />
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              {filteredWorkouts.map((w) => (
                <TouchableOpacity
                  key={w.id}
                  onPress={() => handleSelect(w)}
                  className="bg-white px-5 py-4 rounded-2xl mb-3 border border-gray-100 shadow-sm flex-row items-center justify-between"
                >
                  <Text className="text-gray-900 font-bold text-base">
                    {w.name}
                  </Text>
                  <View className="bg-indigo-50 p-2 rounded-lg">
                    <Plus size={18} color="#4f46e5" />
                  </View>
                </TouchableOpacity>
              ))}

              {filteredWorkouts.length === 0 && (
                <View className="items-center justify-center py-20">
                  <Text className="text-gray-400 font-medium">
                    No workouts found
                  </Text>
                </View>
              )}
              <View className="h-20" />
            </ScrollView>
          </View>
        </SafeAreaView>
      </View>
    </Modal>
  );
}
