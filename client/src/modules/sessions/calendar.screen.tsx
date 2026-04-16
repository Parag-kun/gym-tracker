import { useState, useMemo } from "react";
import { View, Text, TouchableOpacity, Alert } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { LogOut, ChevronRight as ArrowRight, Activity } from "lucide-react-native";

import { Calendar, formatDate } from "@/modules/calendar";
import { RootStackParamList } from "@/interfaces/app-navigator";

import { useSessionsQuery } from "./query";
import { SessionParams } from "./interfaces";
import { useAuth } from "../auth";

type SessionCalendarScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "SessionCalendar"
>;

const useSessionCalendarScreen = () => {
  const navigation = useNavigation<SessionCalendarScreenNavigationProp>();
  const [viewedDate, setViewedDate] = useState(new Date());

  const year = viewedDate.getFullYear();
  const month = viewedDate.getMonth();

  const { logout, email } = useAuth();

  const handleSignOut = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  const handleNavigateToWorkouts = () => {
    navigation.navigate("Workouts");
  };

  const dateParams = useMemo<SessionParams>(() => {
    const start = new Date(year, month, 1);
    const end = new Date(year, month + 1, 0);

    return {
      startDate: formatDate(start),
      endDate: formatDate(end),
    };
  }, [year, month]);

  const { data: sessions, isLoading: sessionsLoading } =
    useSessionsQuery(dateParams);

  const sessionDays = useMemo(() => {
    if (!sessions) return new Set<number>();

    return new Set(sessions.map((s) => parseInt(s.date.split("-")[2], 10)));
  }, [sessions]);

  const handleDayPress = (day: number) => {
    const selectedDate = new Date(year, month, day);
    const dateStr = formatDate(selectedDate);

    navigation.navigate("DaySessions", {
      date: dateStr,
    });
  };

  return {
    viewedDate,
    setViewedDate,
    handleSignOut,
    handleNavigateToWorkouts,
    handleDayPress,
    sessionsLoading,
    sessionDays,
    email,
  };
};

export default function SessionCalendarScreen() {
  const {
    setViewedDate,
    handleSignOut,
    handleNavigateToWorkouts,
    handleDayPress,
    sessionDays,
    email,
  } = useSessionCalendarScreen();

  const initial = email ? email.charAt(0).toUpperCase() : "?";

  return (
    <View className="flex-1 bg-gray-50 pt-12">
      <View className="w-full flex-row justify-between items-center px-6 mb-6">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-indigo-600 items-center justify-center rounded-xl shadow-md shadow-indigo-200 mr-3">
            <Activity size={24} color="white" />
          </View>
          <Text className="text-xl font-black text-gray-900 tracking-tight">
            Iron<Text className="text-indigo-600">Pulse</Text>
          </Text>
        </View>

        <View className="flex-row items-center gap-x-3">
          <View className="w-10 h-10 bg-indigo-600 items-center justify-center rounded-full shadow-md shadow-indigo-200">
            <Text className="text-white font-bold text-lg">{initial}</Text>
          </View>
          <TouchableOpacity
            onPress={handleSignOut}
            className="w-10 h-10 bg-white items-center justify-center rounded-xl shadow-sm border border-gray-100"
          >
            <LogOut size={20} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
      {/* Main Calendar Component */}
      <Calendar
        sessionDays={sessionDays}
        onDateChange={setViewedDate}
        onDayPress={handleDayPress}
      />

      {/* Footer / Workouts Navigation */}
      <View className="px-6 mt-auto mb-10">
        <TouchableOpacity
          onPress={handleNavigateToWorkouts}
          className="w-full h-16 bg-indigo-600 rounded-3xl flex-row items-center justify-between px-6 shadow-lg shadow-indigo-300"
        >
          <Text className="text-white font-bold text-lg ml-3">
            Display Workouts
          </Text>
          <ArrowRight size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
}
