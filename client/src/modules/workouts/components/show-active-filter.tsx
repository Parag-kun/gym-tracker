import { Check } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface ShowActiveFilterProps {
  showActiveOnly: boolean;
  onPress: () => void;
}

export default function ShowActiveFilter({
  showActiveOnly,
  onPress,
}: ShowActiveFilterProps) {
  return (
    <View className="px-6 mb-4 flex-row items-center justify-between">
      <Text className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">
        Filter
      </Text>
      <TouchableOpacity
        onPress={onPress}
        className="flex-row items-center bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm"
      >
        <View
          className={`w-5 h-5 rounded border items-center justify-center mr-2 ${
            showActiveOnly
              ? "bg-indigo-600 border-indigo-600"
              : "bg-white border-gray-300"
          }`}
        >
          {showActiveOnly && <Check size={12} color="white" />}
        </View>
        <Text
          className={`text-xs font-bold ${
            showActiveOnly ? "text-indigo-600" : "text-gray-500"
          }`}
        >
          Show active only
        </Text>
      </TouchableOpacity>
    </View>
  );
}
