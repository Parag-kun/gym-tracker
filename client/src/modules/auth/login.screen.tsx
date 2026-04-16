import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

import { RootStackParamList } from "@/interfaces/app-navigator";

import { useLoginWithEmailMutation } from "./query";

type LoginScreenNavigationProp = StackNavigationProp<
  RootStackParamList,
  "Login"
>;

const useLoginScreen = () => {
  const [email, setEmail] = useState("");
  const navigation = useNavigation<LoginScreenNavigationProp>();

  const mutation = useLoginWithEmailMutation({
    onSuccess: () => {
      navigation.navigate("OTP", { email });
    },
  });

  const handleSubmit = () => {
    if (!email) {
      Alert.alert("Validation Error", "Please enter your email");
      return;
    }

    mutation.mutate(email);
  };

  return {
    email,
    setEmail,
    mutation,
    handleSubmit,
  };
};

export default function LoginScreen() {
  const { email, setEmail, mutation, handleSubmit } = useLoginScreen();

  return (
    <View className="flex-1 items-center justify-center bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-2">
        Welcome Back
      </Text>
      <Text className="text-gray-500 mb-8">Enter your email to sign in</Text>

      <View className="w-full mb-4">
        <TextInput
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          className="w-full h-12 bg-white border border-gray-300 rounded-lg px-4 text-gray-900"
        />
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={mutation.isPending}
        className={`w-full h-12 rounded-lg items-center justify-center ${mutation.isPending ? "bg-indigo-400" : "bg-indigo-600"}`}
      >
        {mutation.isPending ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-semibold text-lg">Send OTP</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}
