import { TouchableOpacity, Text, View } from "react-native";
import { Link } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import "../global.css";

export default function Index() {
  return (
    <View className="flex-1 justify-center items-center bg-gradient-to-br from-blue-500 to-purple-600 px-8">
      <View className="items-center mb-12">
        <Ionicons name="apps" size={80} color="white" />
        <Text className="text-white text-4xl font-bold mt-4 text-center">
          NativeWind
        </Text>
        <Text className="text-white text-4xl font-bold text-center">
          Dock Menu
        </Text>
        <Text className="text-white/80 text-lg text-center mt-4">
          Beautiful, animated dock menus for React Native
        </Text>
      </View>

      <Link href="/dock-demo" asChild>
        <TouchableOpacity className="bg-white/20 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/30 shadow-lg">
          <View className="flex-row items-center">
            <Text className="text-white text-lg font-semibold mr-2">
              View Demo
            </Text>
            <Ionicons name="arrow-forward" size={20} color="white" />
          </View>
        </TouchableOpacity>
      </Link>

      <View className="mt-8 bg-white/10 rounded-2xl p-6 border border-white/20">
        <Text className="text-white text-sm text-center">
          Features: Smooth animations • Blur effects • Customizable icons • Touch feedback
        </Text>
      </View>
    </View>
  );
}
