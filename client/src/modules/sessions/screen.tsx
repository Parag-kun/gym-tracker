import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { ChevronLeft, Plus, Clock, Activity, Trash2 } from "lucide-react-native";
import { StackNavigationProp } from "@react-navigation/stack";

import { RootStackParamList } from "@/interfaces/app-navigator";
import { useWorkoutsQuery } from "@/modules/workouts/query";

import { useSessionsQuery, useDeleteSessionMutation } from "./query";

import AddSessionModal from "./components/add-session-modal";
import NoSessionsPlaceholder from "./components/no-sessions-placeholder";
import { formatDateLabel } from "./utils";

type DaySessionsRouteProp = RouteProp<RootStackParamList, "DaySessions">;
type DaySessionsNavigationProp = StackNavigationProp<
  RootStackParamList,
  "DaySessions"
>;

export default function DaySessionsScreen() {
  const route = useRoute<DaySessionsRouteProp>();
  const navigation = useNavigation<DaySessionsNavigationProp>();
  const { date } = route.params;

  const [isModalVisible, setIsModalVisible] = React.useState(false);

  const { data: workouts } = useWorkoutsQuery();
  const { data: sessions, isLoading: sessionsLoading } = useSessionsQuery({
    startDate: date,
    endDate: date,
  });

  const { mutate: deleteSession } = useDeleteSessionMutation();

  const handleBack = () => {
    navigation.goBack();
  };

  const handleSessionPress = (sessionId: number) => {
    navigation.navigate("SingleSession", { sessionId });
  };

  const handleAddSession = () => {
    setIsModalVisible(true);
  };

  const handleDeleteSession = (sessionId: number) => {
    Alert.alert(
      "Delete Session",
      "Are you sure you want to delete this session? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => deleteSession(sessionId),
        },
      ],
    );
  };

  return (
    <View className="flex-1 pt-12">
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 mb-8">
        <View className="flex-row items-center flex-1">
          <TouchableOpacity
            onPress={handleBack}
            className="w-10 h-10 bg-white items-center justify-center rounded-xl shadow-sm border border-gray-100"
          >
            <ChevronLeft size={24} color="#374151" />
          </TouchableOpacity>
          <View className="ml-4">
            <Text className="text-gray-400 font-bold uppercase text-[10px] tracking-widest mb-0.5">
              Workout Sessions
            </Text>
            <Text className="text-xl font-bold text-gray-900" numberOfLines={1}>
              {formatDateLabel(date)}
            </Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {sessionsLoading ? (
          <View className="items-center justify-center py-20">
            <ActivityIndicator color="#4f46e5" />
          </View>
        ) : !sessions || sessions.length === 0 ? (
          <NoSessionsPlaceholder />
        ) : (
          sessions.map((session, index) => (
            <TouchableOpacity
              key={session.id}
              onPress={() => handleSessionPress(session.id)}
              activeOpacity={0.7}
              className="bg-white rounded-3xl p-6 mb-6 shadow-sm border border-gray-100"
            >
              <View className="flex-row justify-between items-center mb-6">
                <View className="flex-row items-center">
                  <View className="w-10 h-10 bg-indigo-50 rounded-xl items-center justify-center mr-3">
                    <Activity size={20} color="#4f46e5" />
                  </View>
                  <Text className="text-lg font-bold text-gray-900">
                    Session #{index + 1}
                  </Text>
                </View>

                <TouchableOpacity
                  onPress={() => handleDeleteSession(session.id)}
                  className="w-10 h-10 items-center justify-center rounded-xl"
                >
                  <Trash2 size={20} color="#ef4444" />
                </TouchableOpacity>
              </View>

              {session.workouts.map((sw) => {
                const workout = workouts?.find((w) => w.id === sw.id);

                return (
                  <View key={sw.id} className="mb-6 last:mb-0">
                    <Text className="text-base font-bold text-indigo-600 mb-3">
                      {workout?.name || "Unknown Workout"}
                    </Text>
                    <View className="flex-row flex-wrap gap-2">
                      {sw.sets.map((set, setIdx) => (
                        <View
                          key={setIdx}
                          className="bg-gray-50 border border-gray-100 rounded-2xl p-3 min-w-[80px]"
                        >
                          <View className="flex-row items-center mb-1">
                            <Text className="text-[10px] font-black text-gray-400 mr-1">
                              SET
                            </Text>
                            <Text className="text-[10px] font-black text-indigo-600">
                              {setIdx + 1}
                            </Text>
                          </View>
                          <View className="flex-row items-end">
                            <Text className="text-lg font-bold text-gray-900">
                              {set.rep}
                            </Text>
                            <Text className="text-[10px] font-bold text-gray-400 ml-1 mb-1">
                              REPS
                            </Text>
                          </View>
                          <View className="flex-row items-center mt-1">
                            <Clock size={10} color="#9ca3af" />
                            <Text className="text-[10px] font-bold text-gray-500 ml-1">
                              {set.min}m rest
                            </Text>
                          </View>
                        </View>
                      ))}
                    </View>
                  </View>
                );
              })}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Floating Add Button */}
      <View className="absolute bottom-10 left-6 right-6">
        <TouchableOpacity
          onPress={handleAddSession}
          className="w-full h-16 bg-indigo-600 rounded-3xl flex-row items-center justify-center shadow-lg shadow-indigo-300"
        >
          <Plus size={24} color="white" />
          <Text className="text-white font-bold text-lg ml-3">
            Add New Session
          </Text>
        </TouchableOpacity>
      </View>

      <AddSessionModal
        isVisible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        date={date}
      />
    </View>
  );
}
