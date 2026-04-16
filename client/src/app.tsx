import "./global.css";

import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigator from "./app-navigator";
import ReactQueryProvider from "./core/react-query";
import { AuthProvider } from "./modules/auth";

export default function App() {
  return (
    <NavigationContainer>
      <AuthProvider>
        <ReactQueryProvider>
          <SafeAreaProvider>
            <AppNavigator />
            <StatusBar style="auto" />
          </SafeAreaProvider>
        </ReactQueryProvider>
      </AuthProvider>
    </NavigationContainer>
  );
}
