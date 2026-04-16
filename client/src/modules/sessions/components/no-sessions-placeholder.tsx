import { View, Text } from "react-native";
import { Calendar } from "lucide-react-native";

export default function NoSessionsPlaceholder() {
  return (
    <View className="items-center justify-center py-20">
      <View className="w-20 h-20 bg-gray-100 rounded-full items-center justify-center mb-6">
        <Calendar size={40} color="#9ca3af" />
      </View>
      <Text className="text-lg font-bold text-gray-900 mb-2">
        No sessions for the day
      </Text>
      <Text className="text-gray-500 text-center px-10">
        You haven't recorded any gym sessions for this date yet.
      </Text>
    </View>
  );
}
