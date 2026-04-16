import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RootStackParamList } from "@/interfaces/app-navigator";
import { useAuth } from "./context";

import { useLoginWithEmailMutation, useVerifyOTPMutation } from "./query";
import { formatTime } from "./utils";

type OTPScreenRouteProp = RouteProp<RootStackParamList, "OTP">;
type OTPScreenNavigationProp = StackNavigationProp<RootStackParamList, "OTP">;

const useOTPScreen = () => {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState(60); // 5 minutes in seconds
  const inputRefs = useRef<Array<TextInput | null>>([]);
  const route = useRoute<OTPScreenRouteProp>();
  const navigation = useNavigation<OTPScreenNavigationProp>();
  const { login } = useAuth();
  const { email } = route.params;

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const verifyOTPMutation = useVerifyOTPMutation({
    onSuccess: async (data: any) => {
      if (data.token) {
        await login(data.token);
      }
    },
  });

  const resendOTPMutation = useLoginWithEmailMutation({
    onSuccess: () => {
      setTimeLeft(60);
    },
  });

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text.slice(-1);
    setOtp(newOtp);

    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = () => {
    const otpValue = otp.join("");
    if (otpValue.length < 6) {
      Alert.alert("Validation Error", "Please enter all 6 digits of the OTP");
      return;
    }

    verifyOTPMutation.mutate({ email, otp: otpValue });
  };

  const handleResend = () => {
    if (timeLeft === 0 && !resendOTPMutation.isPending) {
      resendOTPMutation.mutate(email);
    }
  };

  const handleTryDifferentEmail = () => {
    navigation.navigate("Login");
  };

  return {
    email,
    otp,
    timeLeft,
    inputRefs,
    verifyOTPMutation,
    resendOTPMutation,
    handleChange,
    handleKeyPress,
    handleSubmit,
    handleResend,
    handleTryDifferentEmail,
  };
};

export default function OTPScreen() {
  const {
    email,
    otp,
    timeLeft,
    inputRefs,
    verifyOTPMutation,
    resendOTPMutation,
    handleChange,
    handleKeyPress,
    handleSubmit,
    handleResend,
    handleTryDifferentEmail,
  } = useOTPScreen();

  return (
    <View className="flex-1 items-center justify-center bg-gray-50 p-6">
      <Text className="text-3xl font-bold text-gray-900 mb-2 text-center">
        Verify Email
      </Text>
      <Text className="text-gray-500 mb-10 text-center leading-relaxed">
        We've sent a 6-digit code to{"\n"}
        <Text className="text-indigo-600 font-semibold">{email}</Text>
      </Text>

      <View className="flex-row justify-between w-full mb-8 px-2">
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            ref={(ref) => {
              inputRefs.current[index] = ref;
            }}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            keyboardType="number-pad"
            maxLength={1}
            className={`w-12 h-14 bg-white border-2 rounded-xl text-center text-2xl font-bold text-gray-900 ${
              digit ? "border-indigo-600" : "border-gray-200"
            }`}
          />
        ))}
      </View>

      <View className="mb-10 items-center">
        {timeLeft > 0 ? (
          <Text className="text-gray-500 text-base">
            Resend code in{" "}
            <Text className="text-indigo-600 font-bold">
              {formatTime(timeLeft)}
            </Text>
          </Text>
        ) : (
          <TouchableOpacity
            onPress={handleResend}
            disabled={resendOTPMutation.isPending}
          >
            {resendOTPMutation.isPending ? (
              <ActivityIndicator color="#4f46e5" size="small" />
            ) : (
              <Text className="text-indigo-600 font-bold text-base">
                Resend Code
              </Text>
            )}
          </TouchableOpacity>
        )}
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={verifyOTPMutation.isPending}
        className={`w-full h-14 rounded-2xl items-center justify-center ${
          verifyOTPMutation.isPending ? "bg-indigo-400" : "bg-indigo-600"
        } shadow-lg shadow-indigo-200`}
      >
        {verifyOTPMutation.isPending ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white font-bold text-lg">Verify & Sign In</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity onPress={handleTryDifferentEmail} className="mt-8 py-2">
        <Text className="text-indigo-600 font-bold text-base">
          Try different email address
        </Text>
      </TouchableOpacity>
    </View>
  );
}
