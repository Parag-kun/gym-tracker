import { Text, View } from "react-native";

interface ActivityIndicatorProps {
  isActive: boolean;
}

export default function ActivityIndicator({
  isActive,
}: ActivityIndicatorProps) {
  return (
    <View
      className={`px-2 py-1 rounded-lg border ${
        isActive
          ? "bg-emerald-50 border-emerald-100"
          : "bg-gray-100 border-gray-200"
      }`}
    >
      <Text
        className={`text-[9px] font-black uppercase tracking-tighter ${
          isActive ? "text-emerald-600" : "text-gray-500"
        }`}
      >
        {isActive ? "ACTIVE" : "INACTIVE"}
      </Text>
    </View>
  );
}
