import { Alert } from "react-native";

export const useAPIError = (title: string) => (error: any) => {
  const errorMessage =
    error.response?.data?.message || error.message || "An error occurred";
  Alert.alert(title, errorMessage);
};
