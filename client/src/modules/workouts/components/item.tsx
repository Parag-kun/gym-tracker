import React, { useMemo } from "react";
import { TouchableOpacity, View, Text } from "react-native";

import { Workout } from "../interfaces";
import ActivityIndicator from "@/components/activity-indicator";

interface WorkoutItemProps {
  item: Workout;
  onPress: (workout: Workout) => void;
}

export const WorkoutItem: React.FC<WorkoutItemProps> = ({ item, onPress }) => {
  const groupedCategories = useMemo(() => {
    if (!item.categories) return {};

    return item.categories.reduce(
      (acc, cat) => {
        const group = cat.groupName;
        if (!acc[group]) acc[group] = [];
        acc[group].push(cat.name);
        return acc;
      },
      {} as Record<string, string[]>,
    );
  }, [item.categories]);

  const groupNames = Object.keys(groupedCategories);

  return (
    <TouchableOpacity
      onPress={() => onPress(item)}
      activeOpacity={0.7}
      className="bg-white p-5 rounded-3xl mb-4 flex-row items-center shadow-sm border border-gray-100"
    >
      <View className="flex-1">
        <Text className="text-xl font-bold text-gray-900 mb-2">
          {item.name}
        </Text>

        <View className="gap-y-3">
          {groupNames.map((group) => (
            <View key={group}>
              <Text className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1.5 ml-0.5">
                {group}
              </Text>
              <View className="flex-row flex-wrap">
                {groupedCategories[group].map((catName) => (
                  <View
                    key={catName}
                    className="bg-indigo-50 px-2.5 py-1 rounded-lg mr-1.5 mb-1.5 border border-indigo-100"
                  >
                    <Text className="text-[10px] font-bold text-indigo-600">
                      {catName}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      <View className="h-full">
        <ActivityIndicator isActive={item.status === "ACTIVE"} />
      </View>
    </TouchableOpacity>
  );
};
