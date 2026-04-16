import React from "react";
import { View, ActivityIndicator } from "react-native";
import { createStackNavigator } from "@react-navigation/stack";
import { LoginScreen, OTPScreen, useAuth } from "./modules/auth";
import {
  SessionCalendarScreen,
  DaySessionsScreen,
  SingleSessionScreen,
} from "./modules/sessions";
import WorkoutsScreen from "./modules/workouts/screen";
import { RootStackParamList } from "./interfaces/app-navigator";

const Stack = createStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        gestureEnabled: true,
      }}
    >
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="SessionCalendar"
            component={SessionCalendarScreen}
          />
          <Stack.Screen name="Workouts" component={WorkoutsScreen} />
          <Stack.Screen name="DaySessions" component={DaySessionsScreen} />
          <Stack.Screen name="SingleSession" component={SingleSessionScreen} />
        </>
      ) : (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="OTP" component={OTPScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
