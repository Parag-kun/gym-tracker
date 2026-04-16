import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { X, Plus, Trash2, Dumbbell } from "lucide-react-native";

import { useCreateSessionMutation } from "../query";
import { CreateSessionParams, LocalWorkout } from "../interfaces";
import WorkoutPickerModal from "./workout-picker-modal";

interface AddSessionModalProps {
  isVisible: boolean;
  onClose: () => void;
  date: string;
}

export default function AddSessionModal({
  isVisible,
  onClose,
  date,
}: AddSessionModalProps) {
  const createSessionMutation = useCreateSessionMutation({
    onSuccess: () => {
      resetAndClose();
    },
  });

  const [selectedWorkouts, setSelectedWorkouts] = useState<LocalWorkout[]>([]);
  const [isPickingWorkout, setIsPickingWorkout] = useState(false);

  const handleAddWorkout = (workout: { id: number; name: string }) => {
    setSelectedWorkouts([
      ...selectedWorkouts,
      {
        id: workout.id,
        name: workout.name,
        sets: [{ rep: 10, weight: 0 }], // Default first set
      },
    ]);
    setIsPickingWorkout(false);
  };

  const removeWorkout = (id: number) => {
    setSelectedWorkouts(selectedWorkouts.filter((sw) => sw.id !== id));
  };

  const addSet = (id: number) => {
    setSelectedWorkouts(
      selectedWorkouts.map((sw) => {
        if (sw.id === id) {
          const lastSet = sw.sets[sw.sets.length - 1] || { rep: 10, weight: 0 };
          return {
            ...sw,
            sets: [...sw.sets, { ...lastSet }],
          };
        }
        return sw;
      }),
    );
  };

  const updateSet = (
    id: number,
    setIdx: number,
    field: "rep" | "weight",
    value: string,
  ) => {
    const numValue = parseFloat(value) || 0;
    setSelectedWorkouts(
      selectedWorkouts.map((sw) => {
        if (sw.id === id) {
          const newSets = [...sw.sets];
          newSets[setIdx] = { ...newSets[setIdx], [field]: numValue };
          return { ...sw, sets: newSets };
        }
        return sw;
      }),
    );
  };

  const removeSet = (id: number, setIdx: number) => {
    setSelectedWorkouts(
      selectedWorkouts.map((sw) => {
        if (sw.id === id) {
          return {
            ...sw,
            sets: sw.sets.filter((_, idx) => idx !== setIdx),
          };
        }
        return sw;
      }),
    );
  };

  const handleSave = () => {
    if (selectedWorkouts.length === 0) return;

    const params: CreateSessionParams = {
      date,
      workouts: selectedWorkouts.map((sw) => ({
        id: sw.id,
        sets: sw.sets,
      })),
    };

    createSessionMutation.mutate(params);
  };

  const resetAndClose = () => {
    setSelectedWorkouts([]);
    setIsPickingWorkout(false);
    onClose();
  };

  return (
    <Modal
      visible={isVisible}
      animationType="slide"
      transparent={true}
      onRequestClose={resetAndClose}
    >
      <View className="flex-1 bg-black/60">
        <SafeAreaView className="flex-1 mt-10 bg-gray-50 rounded-t-[40px] overflow-hidden">
          {/* Header */}
          <View className="flex-row items-center justify-between px-6 py-4 border-b border-gray-100 bg-white">
            <TouchableOpacity onPress={resetAndClose} className="p-2">
              <X size={24} color="#374151" />
            </TouchableOpacity>
            <Text className="text-lg font-bold text-gray-900">Add Session</Text>
            <TouchableOpacity
              onPress={handleSave}
              disabled={
                selectedWorkouts.length === 0 || createSessionMutation.isPending
              }
              className={`px-4 py-2 rounded-xl ${
                selectedWorkouts.length === 0 ? "bg-gray-200" : "bg-indigo-600"
              }`}
            >
              {createSessionMutation.isPending ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text className="text-white font-bold">Save</Text>
              )}
            </TouchableOpacity>
          </View>

          <ScrollView
            className="flex-1 px-6 pt-6"
            showsVerticalScrollIndicator={false}
          >
            {/* Add Workout Section */}
            <TouchableOpacity
              onPress={() => setIsPickingWorkout(true)}
              className="bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-3xl p-6 mb-8 flex-row items-center justify-center"
            >
              <Plus size={20} color="#4f46e5" />
              <Text className="text-indigo-600 font-bold ml-2 text-lg">
                Add Workout
              </Text>
            </TouchableOpacity>

            {/* Selected Workouts List */}
            {selectedWorkouts.map((sw) => (
              <View
                key={sw.id}
                className="bg-white rounded-3xl p-6 mb-6 shadow-sm border border-gray-100"
              >
                <View className="flex-row items-center justify-between mb-6">
                  <View className="flex-row items-center flex-1">
                    <View className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center mr-3">
                      <Dumbbell size={20} color="#4f46e5" />
                    </View>
                    <Text className="text-lg font-bold text-gray-900 flex-1">
                      {sw.name}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={() => removeWorkout(sw.id)}
                    className="p-2"
                  >
                    <Trash2 size={20} color="#ef4444" />
                  </TouchableOpacity>
                </View>

                {/* Sets List */}
                <View className="gap-y-4">
                  {sw.sets.map((set, setIdx) => (
                    <View
                      key={setIdx}
                      className="flex-row items-center bg-gray-50 p-4 rounded-2xl border border-gray-100"
                    >
                      <View className="w-8 h-8 bg-white rounded-lg items-center justify-center mr-4 border border-gray-100">
                        <Text className="text-xs font-black text-indigo-600">
                          {setIdx + 1}
                        </Text>
                      </View>
                      <View className="flex-1 flex-row gap-x-4">
                        <View className="flex-1">
                          <Text className="text-[10px] font-black text-gray-400 uppercase mb-1">
                            Reps
                          </Text>
                          <TextInput
                            className="text-lg font-bold text-gray-900 border-b border-indigo-200 p-0"
                            keyboardType="numeric"
                            value={set.rep?.toString()}
                            onChangeText={(val) =>
                              updateSet(sw.id, setIdx, "rep", val)
                            }
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="text-[10px] font-black text-gray-400 uppercase mb-1">
                            Weight (kg)
                          </Text>
                          <TextInput
                            className="text-lg font-bold text-gray-900 border-b border-indigo-200 p-0"
                            keyboardType="numeric"
                            value={set.weight?.toString()}
                            onChangeText={(val) =>
                              updateSet(sw.id, setIdx, "weight", val)
                            }
                          />
                        </View>
                      </View>
                      {sw.sets.length > 1 && (
                        <TouchableOpacity
                          onPress={() => removeSet(sw.id, setIdx)}
                          className="ml-4 p-2"
                        >
                          <Trash2 size={16} color="#9ca3af" />
                        </TouchableOpacity>
                      )}
                    </View>
                  ))}
                  <TouchableOpacity
                    onPress={() => addSet(sw.id)}
                    className="mt-2 py-3 bg-gray-100 rounded-2xl flex-row items-center justify-center"
                  >
                    <Plus size={16} color="#4b5563" />
                    <Text className="text-gray-600 font-bold ml-2">
                      Add Set
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View className="h-20" />
          </ScrollView>

          <WorkoutPickerModal
            isVisible={isPickingWorkout}
            onClose={() => setIsPickingWorkout(false)}
            onSelect={handleAddWorkout}
            excludeIds={selectedWorkouts.map((sw) => sw.id)}
          />
        </SafeAreaView>
      </View>
    </Modal>
  );
}
