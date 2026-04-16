import { Dumbbell } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface NoWorkoutsPlaceholderProps {
  onAdd: () => void;
}

export default function NoWorkoutsPlaceholder({
  onAdd,
}: NoWorkoutsPlaceholderProps) {
  return (
    <View className="flex-1 items-center justify-center">
      <View className="w-24 h-24 bg-indigo-50 rounded-full items-center justify-center mb-6">
        <Dumbbell size={48} color="#4f46e5" />
      </View>
      <Text className="text-xl font-bold text-gray-900 mb-2 text-center">
        No workouts available
      </Text>
      <Text className="text-gray-500 text-center leading-relaxed mb-8 px-8">
        You haven't added any workouts yet. Create your first one to start
        tracking your progress!
      </Text>
      <TouchableOpacity
        onPress={() => onAdd()}
        className="bg-white border-2 border-indigo-600 px-8 py-3 rounded-2xl"
      >
        <Text className="text-indigo-600 font-bold text-lg">
          Add Your First Workout
        </Text>
      </TouchableOpacity>
    </View>
  );
}
