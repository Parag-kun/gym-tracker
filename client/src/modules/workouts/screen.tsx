import React, { useState, useMemo } from "react";
import { AlertCircle } from "lucide-react-native";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";

import { RootStackParamList } from "@/interfaces/app-navigator";

import { WorkoutModal } from "./components/add-edit-modal";
import { WorkoutItem } from "./components/item";
import { Workout } from "./interfaces";

import {
  useWorkoutsQuery,
  useCreateWorkoutMutation,
  useUpdateWorkoutMutation,
} from "./query";
import { useCategoriesQuery } from "./category.query";
import NoWorkoutsPlaceholder from "./components/placeholder";
import ShowActiveFilter from "./components/show-active-filter";
import Header from "./components/header";

type WorkoutsScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Workouts"
>;

const useWorkoutsScreen = (navigation: WorkoutsScreenNavigationProp) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [showActiveOnly, setShowActiveOnly] = useState(true);

  const { data: workouts, isLoading, isError, refetch } = useWorkoutsQuery();
  const { data: categoriesData } = useCategoriesQuery();

  const enrichedWorkouts = useMemo(() => {
    if (!workouts || !categoriesData) return workouts || [];

    const { categories, groups } = categoriesData;

    return workouts
      .filter((w) => !showActiveOnly || w.status === "ACTIVE")
      .map((workout: Workout) => {
        const enrichedCategories = workout.categoryIds
          .map((catId: number) => {
            const category = categories.find((c) => c.id === catId);
            if (!category) return null;

            const group = groups.find((g) => g.id === category.categoryGroupId);
            return {
              id: category.id,
              name: category.name,
              groupName: group ? group.name : "Other",
            };
          })
          .filter((c: any): c is NonNullable<typeof c> => c !== null);

        return {
          ...workout,
          categories: enrichedCategories,
        };
      });
  }, [workouts, categoriesData, showActiveOnly]);

  const createWorkoutMutation = useCreateWorkoutMutation({
    onSuccess: () => {
      setIsModalVisible(false);
    },
  });
  const updateWorkoutMutation = useUpdateWorkoutMutation({
    onSuccess: () => {
      setIsModalVisible(false);
      setSelectedWorkout(null);
    },
  });

  const handleBack = () => {
    navigation.goBack();
  };

  const handleConfirm = (
    name: string,
    categoryIds: number[],
    status: "ACTIVE" | "INACTIVE",
  ) => {
    if (selectedWorkout) {
      updateWorkoutMutation.mutate({
        id: selectedWorkout.id,
        data: { name, categoryIds, status },
      });
    } else {
      createWorkoutMutation.mutate({ name, categoryIds, status });
    }
  };

  const handleOpenModal = (workout?: Workout) => {
    setSelectedWorkout(workout || null);
    setIsModalVisible(true);
  };

  return {
    workouts: enrichedWorkouts,
    isLoading,
    isError,
    isModalVisible,
    setIsModalVisible,
    selectedWorkout,
    handleBack,
    handleConfirm,
    handleOpenModal,
    showActiveOnly,
    setShowActiveOnly,
    isPending:
      createWorkoutMutation.isPending || updateWorkoutMutation.isPending,
    refetch,
  };
};

export default function WorkoutsScreen({
  navigation,
}: {
  navigation: WorkoutsScreenNavigationProp;
}) {
  const {
    workouts,
    isLoading,
    isError,
    isModalVisible,
    setIsModalVisible,
    selectedWorkout,
    handleBack,
    handleConfirm,
    handleOpenModal,
    isPending,
    showActiveOnly,
    setShowActiveOnly,
    refetch,
  } = useWorkoutsScreen(navigation);

  const renderWorkoutItem = ({ item }: { item: Workout }) => (
    <WorkoutItem item={item} onPress={handleOpenModal} />
  );

  return (
    <View className="flex-1 bg-gray-50 pt-12">
      <Header handleBack={handleBack} handleOpenModal={handleOpenModal} />

      <ShowActiveFilter
        showActiveOnly={showActiveOnly}
        onPress={() => setShowActiveOnly(!showActiveOnly)}
      />

      <View className="flex-1 px-6">
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#4f46e5" />
          </View>
        ) : isError ? (
          <View className="flex-1 items-center justify-center">
            <AlertCircle size={48} color="#ef4444" className="mb-4" />
            <Text className="text-lg font-bold text-gray-900 mb-2">
              Error loading workouts
            </Text>
            <TouchableOpacity
              onPress={() => refetch()}
              className="bg-indigo-600 px-6 py-2 rounded-xl"
            >
              <Text className="text-white font-bold">Retry</Text>
            </TouchableOpacity>
          </View>
        ) : workouts?.length === 0 ? (
          <NoWorkoutsPlaceholder onAdd={handleOpenModal} />
        ) : (
          <FlatList
            data={workouts}
            renderItem={renderWorkoutItem}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 100 }}
          />
        )}
      </View>

      {/* Workout Modal (Unified Add/Edit) */}
      <WorkoutModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        onConfirm={handleConfirm}
        isPending={isPending}
        workout={selectedWorkout}
      />
    </View>
  );
}
