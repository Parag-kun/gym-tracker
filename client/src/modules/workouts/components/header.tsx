import { ChevronLeft, Plus } from "lucide-react-native";
import { Text, TouchableOpacity, View } from "react-native";

interface HeaderProps {
  handleBack: () => void;
  handleOpenModal: () => void;
}

export default function Header({ handleBack, handleOpenModal }: HeaderProps) {
  return (
    <View className="flex-row items-center justify-between px-6 mb-8">
      <View className="flex-row items-center">
        <TouchableOpacity
          onPress={handleBack}
          className="w-10 h-10 bg-white items-center justify-center rounded-xl shadow-sm border border-gray-100"
        >
          <ChevronLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text className="ml-4 text-2xl font-bold text-gray-900">Workouts</Text>
      </View>

      <TouchableOpacity
        onPress={() => handleOpenModal()}
        className="w-10 h-10 bg-indigo-600 items-center justify-center rounded-xl shadow-md shadow-indigo-200"
      >
        <Plus size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
}
