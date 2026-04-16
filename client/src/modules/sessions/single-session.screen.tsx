import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
} from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import {
  ChevronLeft,
  Edit2,
  Check,
  X,
  Plus,
  Trash2,
  Clock,
  Dumbbell,
} from "lucide-react-native";
import { StackNavigationProp } from "@react-navigation/stack";

import { RootStackParamList } from "@/interfaces/app-navigator";
import { useWorkoutsQuery } from "@/modules/workouts/query";
import { useSessionQuery, useUpdateSessionMutation } from "./query";
import { Session } from "./interfaces";
import WorkoutPickerModal from "./components/workout-picker-modal";
import { formatDateLabel } from "./utils";

type SingleSessionRouteProp = RouteProp<RootStackParamList, "SingleSession">;
type SingleSessionNavigationProp = StackNavigationProp<
  RootStackParamList,
  "SingleSession"
>;

export default function SingleSessionScreen() {
  const route = useRoute<SingleSessionRouteProp>();
  const navigation = useNavigation<SingleSessionNavigationProp>();
  const { sessionId } = route.params;

  const { data: session, isLoading } = useSessionQuery(sessionId);
  const { data: workouts } = useWorkoutsQuery();
  const updateSessionMutation = useUpdateSessionMutation({
    onSuccess: () => setIsEditMode(false),
  });

  const [isEditMode, setIsEditMode] = useState(false);
  const [editedSession, setEditedSession] = useState<Session | null>(null);
  const [isPickingWorkout, setIsPickingWorkout] = useState(false);

  useEffect(() => {
    if (session) {
      setEditedSession(JSON.parse(JSON.stringify(session)));
    }
  }, [session, isEditMode]);

  const handleBack = () => {
    navigation.goBack();
  };

  const handleToggleEdit = () => {
    if (isEditMode) {
      setIsEditMode(false);
    } else {
      setIsEditMode(true);
    }
  };

  const handleSave = () => {
    if (editedSession) {
      updateSessionMutation.mutate({
        id: sessionId,
        data: editedSession,
      });
    }
  };

  const updateSet = (
    workoutIdx: number,
    setIdx: number,
    field: "rep" | "min",
    value: string,
  ) => {
    if (!editedSession) return;

    const newSession = { ...editedSession };
    const numValue = parseInt(value) || 0;
    newSession.workouts[workoutIdx].sets[setIdx][field] = numValue;
    setEditedSession(newSession);
  };

  const addSet = (workoutIdx: number) => {
    if (!editedSession) return;
    const newSession = { ...editedSession };
    newSession.workouts[workoutIdx].sets.push({ rep: 10, min: 1 });
    setEditedSession(newSession);
  };

  const removeSet = (workoutIdx: number, setIdx: number) => {
    if (!editedSession) return;
    const newSession = { ...editedSession };
    newSession.workouts[workoutIdx].sets.splice(setIdx, 1);
    setEditedSession(newSession);
  };

  const handleAddWorkout = (workout: { id: number; name: string }) => {
    if (!editedSession) return;
    const newSession = { ...editedSession };
    newSession.workouts.push({
      id: workout.id,
      sets: [{ rep: 10, min: 1 }],
    });
    setEditedSession(newSession);
    setIsPickingWorkout(false);
  };

  const handleRemoveWorkout = (workoutIdx: number) => {
    if (!editedSession) return;
    const newSession = { ...editedSession };
    newSession.workouts.splice(workoutIdx, 1);
    setEditedSession(newSession);
  };

  if (isLoading || !editedSession) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <ActivityIndicator color="#4f46e5" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-50 pt-12">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 mb-8">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={handleBack}
            className="w-10 h-10 bg-white items-center justify-center rounded-xl border border-gray-100"
          >
            <ChevronLeft size={24} color="#374151" />
          </TouchableOpacity>
          <View className="ml-4">
            <Text className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-0.5">
              Ref #{sessionId}
            </Text>
            <Text className="text-xl font-bold text-gray-900">
              {formatDateLabel(session?.date || "")}
            </Text>
          </View>
        </View>

        <View className="flex-row gap-x-2">
          {isEditMode ? (
            <>
              <TouchableOpacity
                onPress={handleToggleEdit}
                className="w-10 h-10 bg-white items-center justify-center rounded-xl border border-gray-100"
              >
                <X size={20} color="#ef4444" />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={handleSave}
                disabled={updateSessionMutation.isPending}
                className="w-10 h-10 bg-indigo-600 items-center justify-center rounded-xl"
              >
                {updateSessionMutation.isPending ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <Check size={20} color="white" />
                )}
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              onPress={handleToggleEdit}
              className="w-10 h-10 bg-white items-center justify-center rounded-xl border border-gray-100"
            >
              <Edit2 size={20} color="#4f46e5" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 150 }}
      >
        {editedSession.workouts.map((sw, wIdx) => {
          const workout = workouts?.find((w) => w.id === sw.id);
          return (
            <View
              key={sw.id}
              className="bg-white rounded-3xl p-6 mb-6 border border-gray-100"
            >
              <View className="flex-row items-center mb-6">
                <View className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center mr-3">
                  <Dumbbell size={20} color="#4f46e5" />
                </View>
                <Text className="text-lg font-bold text-gray-900 flex-1">
                  {workout?.name || "Workout"}
                </Text>
                {isEditMode && (
                  <View className="flex-row gap-x-2">
                    <TouchableOpacity
                      onPress={() => addSet(wIdx)}
                      className="bg-indigo-50 px-3 py-1.5 rounded-lg flex-row items-center"
                    >
                      <Plus size={14} color="#4f46e5" />
                      <Text className="text-[10px] font-bold text-indigo-600 ml-1">
                        ADD SET
                      </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleRemoveWorkout(wIdx)}
                      className="bg-red-50 p-1.5 rounded-lg"
                    >
                      <Trash2 size={14} color="#ef4444" />
                    </TouchableOpacity>
                  </View>
                )}
              </View>

              <View className="gap-y-4">
                {sw.sets.map((set, sIdx) => (
                  <View
                    key={sIdx}
                    className={`flex-row items-center p-4 rounded-2xl border ${
                      isEditMode
                        ? "bg-white border-indigo-100"
                        : "bg-gray-50 border-gray-100"
                    }`}
                  >
                    <View className="w-8 h-8 bg-gray-200 rounded-lg items-center justify-center mr-4">
                      <Text className="text-xs font-black text-gray-500">
                        {sIdx + 1}
                      </Text>
                    </View>

                    <View className="flex-1 flex-row items-center gap-x-6">
                      <View className="flex-1">
                        <Text className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                          Reps
                        </Text>
                        {isEditMode ? (
                          <TextInput
                            className="text-lg font-bold text-gray-900 border-b border-indigo-200 p-0"
                            keyboardType="numeric"
                            value={set.rep?.toString()}
                            onChangeText={(val) =>
                              updateSet(wIdx, sIdx, "rep", val)
                            }
                          />
                        ) : (
                          <Text className="text-lg font-bold text-gray-900">
                            {set.rep}
                          </Text>
                        )}
                      </View>

                      <View className="flex-1">
                        <Text className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">
                          Rest (m)
                        </Text>
                        <View className="flex-row items-center">
                          {isEditMode ? (
                            <TextInput
                              className="text-lg font-bold text-gray-900 border-b border-indigo-200 p-0 flex-1"
                              keyboardType="numeric"
                              value={set.min?.toString()}
                              onChangeText={(val) =>
                                updateSet(wIdx, sIdx, "min", val)
                              }
                            />
                          ) : (
                            <>
                              <Clock
                                size={14}
                                color="#9ca3af"
                                className="mr-1.5"
                              />
                              <Text className="text-lg font-bold text-gray-900">
                                {set.min}
                              </Text>
                            </>
                          )}
                        </View>
                      </View>
                    </View>

                    {isEditMode && sw.sets.length > 1 && (
                      <TouchableOpacity
                        onPress={() => removeSet(wIdx, sIdx)}
                        className="ml-4 p-2"
                      >
                        <Trash2 size={18} color="#ef4444" />
                      </TouchableOpacity>
                    )}
                  </View>
                ))}
              </View>
            </View>
          );
        })}

        {isEditMode && (
          <TouchableOpacity
            onPress={() => setIsPickingWorkout(true)}
            className="bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-3xl p-6 mb-8 flex-row items-center justify-center"
          >
            <Plus size={20} color="#4f46e5" />
            <Text className="text-indigo-600 font-bold ml-2 text-lg">
              Add Workout
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      {isEditMode && (
        <View className="absolute bottom-10 left-6 right-6">
          <TouchableOpacity
            onPress={handleSave}
            disabled={updateSessionMutation.isPending}
            className="w-full h-16 bg-indigo-600 rounded-3xl flex-row items-center justify-center"
          >
            {updateSessionMutation.isPending ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Check size={24} color="white" />
                <Text className="text-white font-bold text-lg ml-3">
                  Save Changes
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      )}

      <WorkoutPickerModal
        isVisible={isPickingWorkout}
        onClose={() => setIsPickingWorkout(false)}
        onSelect={handleAddWorkout}
        excludeIds={editedSession.workouts.map((sw) => sw.id)}
      />
    </View>
  );
}
