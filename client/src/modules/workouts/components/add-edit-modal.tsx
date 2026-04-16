import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  TextInput,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { X, Check } from "lucide-react-native";

import { useCategoriesQuery } from "../category.query";
import { Workout } from "../interfaces";

interface WorkoutModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: (
    name: string,
    categoryIds: number[],
    status: Workout["status"],
  ) => void;
  isPending: boolean;
  workout?: Workout | null;
}

export const WorkoutModal: React.FC<WorkoutModalProps> = ({
  visible,
  onClose,
  onConfirm,
  isPending,
  workout,
}) => {
  const [workoutName, setWorkoutName] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<Set<number>>(
    new Set(),
  );
  const [status, setStatus] = useState<Workout["status"]>("ACTIVE");

  const { data: categoriesData, isLoading: categoriesLoading } =
    useCategoriesQuery();

  // Reset or populate fields when modal opens or workout prop changes
  useEffect(() => {
    if (visible) {
      if (workout) {
        setWorkoutName(workout.name);
        setSelectedCategoryIds(new Set(workout.categoryIds));
        setStatus(workout.status);
      } else {
        setWorkoutName("");
        setSelectedCategoryIds(new Set());
        setStatus("ACTIVE");
      }
    }
  }, [visible, workout]);

  const toggleCategory = (id: number) => {
    setSelectedCategoryIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleConfirm = () => {
    if (workoutName.trim()) {
      onConfirm(workoutName.trim(), Array.from(selectedCategoryIds), status);
    }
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
        <View
          className="w-full bg-white rounded-3xl p-6 shadow-2xl"
          onStartShouldSetResponder={() => true}
          onTouchEnd={(e) => e.stopPropagation()}
        >
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-xl font-bold text-gray-900">
              {workout ? "Edit Workout" : "New Workout"}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#9ca3af" />
            </TouchableOpacity>
          </View>

          <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-widest">
            Workout Name
          </Text>
          <TextInput
            value={workoutName}
            onChangeText={setWorkoutName}
            placeholder="e.g. Bench Press"
            className="bg-gray-50 border border-gray-200 rounded-2xl h-14 px-4 text-lg font-semibold text-gray-900 mb-6"
            autoFocus
          />

          {workout && (
            <View className="flex-row items-center justify-between mb-8 bg-gray-50 p-4 rounded-2xl border border-gray-100">
              <View>
                <Text className="text-gray-900 font-bold text-sm">Status</Text>
                <Text className="text-gray-400 text-xs">
                  Visible in calendar and active lists
                </Text>
              </View>
              <View className="flex-row bg-gray-200 p-1 rounded-xl">
                <TouchableOpacity
                  onPress={() => setStatus("ACTIVE")}
                  className={`px-4 py-2 rounded-lg ${
                    status === "ACTIVE" ? "bg-white" : ""
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      status === "ACTIVE" ? "text-indigo-600" : "text-gray-500"
                    }`}
                  >
                    Active
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setStatus("INACTIVE")}
                  className={`px-4 py-2 rounded-lg ${
                    status === "INACTIVE" ? "bg-white" : ""
                  }`}
                >
                  <Text
                    className={`text-xs font-bold ${
                      status === "INACTIVE" ? "text-gray-600" : "text-gray-500"
                    }`}
                  >
                    Inactive
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          <Text className="text-gray-400 font-bold mb-3 uppercase text-xs tracking-widest">
            Categories (Multi-choice)
          </Text>

          <View className="max-h-48 mb-8">
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ flexWrap: "wrap", flexDirection: "row" }}
            >
              {categoriesLoading ? (
                <ActivityIndicator color="#4f46e5" />
              ) : (
                categoriesData?.categories.map((category) => {
                  const isSelected = selectedCategoryIds.has(category.id);
                  return (
                    <TouchableOpacity
                      key={category.id}
                      onPress={() => toggleCategory(category.id)}
                      className={`mr-2 mb-2 flex-row items-center px-4 py-2 rounded-full border ${
                        isSelected
                          ? "bg-indigo-600 border-indigo-600"
                          : "bg-white border-gray-200"
                      }`}
                    >
                      {isSelected && (
                        <Check
                          size={14}
                          color="white"
                          style={{ marginRight: 4 }}
                        />
                      )}
                      <Text
                        className={`text-sm font-bold ${
                          isSelected ? "text-white" : "text-gray-600"
                        }`}
                      >
                        {category.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })
              )}
            </ScrollView>
          </View>

          <TouchableOpacity
            onPress={handleConfirm}
            disabled={isPending || !workoutName.trim()}
            className={`w-full h-14 rounded-2xl items-center justify-center shadow-lg ${
              isPending || !workoutName.trim()
                ? "bg-indigo-300"
                : "bg-indigo-600 shadow-indigo-300"
            }`}
          >
            {isPending ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-lg">
                {workout ? "Save Changes" : "Create Workout"}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};
