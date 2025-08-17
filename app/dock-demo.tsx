import React, { useState } from 'react';
import { Alert, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import DockMenu from '../components/DockMenu';
import AdvancedDockMenu from '../components/AdvancedDockMenu';
import { Ionicons } from '@expo/vector-icons';

export default function DockDemo() {
  const [currentDemo, setCurrentDemo] = useState<'basic' | 'advanced'>('basic');

  const basicDockItems = [
    {
      id: "home",
      icon: "home" as const,
      onPress: () => Alert.alert("Home", "Home pressed"),
    },
    {
      id: "search",
      icon: "search" as const,
      onPress: () => Alert.alert("Search", "Search pressed"),
    },
    {
      id: "heart",
      icon: "heart" as const,
      onPress: () => Alert.alert("Favorites", "Favorites pressed"),
    },
    {
      id: "person",
      icon: "person" as const,
      onPress: () => Alert.alert("Profile", "Profile pressed"),
    },
  ];

  const advancedDockItems = [
    {
      id: "home",
      icon: "home" as const,
      color: "#3b82f6",
      onPress: () => Alert.alert("Home", "Home pressed"),
    },
    {
      id: "search",
      icon: "search" as const,
      color: "#10b981",
      onPress: () => Alert.alert("Search", "Search pressed"),
    },
    {
      id: "heart",
      icon: "heart" as const,
      color: "#ef4444",
      onPress: () => Alert.alert("Favorites", "Favorites pressed"),
    },
    {
      id: "camera",
      icon: "camera" as const,
      color: "#8b5cf6",
      onPress: () => Alert.alert("Camera", "Camera pressed"),
    },
    {
      id: "settings",
      icon: "settings" as const,
      color: "#6b7280",
      onPress: () => Alert.alert("Settings", "Settings pressed"),
    },
  ];

  return (
    <ScrollView className="flex-1 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <View className="flex-1 pt-16 px-6">
        <Text className="text-white text-3xl font-bold text-center mb-2">
          NativeWind Dock Menu
        </Text>
        <Text className="text-white/80 text-center mb-8">
          Interactive dock menus with smooth animations
        </Text>

        {/* Toggle Buttons */}
        <View className="flex-row justify-center mb-8 bg-white/10 rounded-2xl p-2">
          <TouchableOpacity
            onPress={() => setCurrentDemo('basic')}
            className={`flex-1 py-3 px-6 rounded-xl ${
              currentDemo === 'basic' ? 'bg-white/20' : 'bg-transparent'
            }`}
          >
            <Text className={`text-center font-semibold ${
              currentDemo === 'basic' ? 'text-white' : 'text-white/70'
            }`}>
              Basic Dock
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setCurrentDemo('advanced')}
            className={`flex-1 py-3 px-6 rounded-xl ${
              currentDemo === 'advanced' ? 'bg-white/20' : 'bg-transparent'
            }`}
          >
            <Text className={`text-center font-semibold ${
              currentDemo === 'advanced' ? 'text-white' : 'text-white/70'
            }`}>
              Advanced Dock
            </Text>
          </TouchableOpacity>
        </View>

        {/* Feature Cards */}
        <View className="space-y-4 mb-20">
          <View className="bg-white/10 rounded-2xl p-6 border border-white/20">
            <View className="flex-row items-center mb-3">
              <Ionicons name="sparkles" size={24} color="#fbbf24" />
              <Text className="text-white text-lg font-semibold ml-3">
                Smooth Animations
              </Text>
            </View>
            <Text className="text-white/80">
              Spring-based animations with scale and translate effects for a native feel.
            </Text>
          </View>

          <View className="bg-white/10 rounded-2xl p-6 border border-white/20">
            <View className="flex-row items-center mb-3">
              <Ionicons name="layers" size={24} color="#8b5cf6" />
              <Text className="text-white text-lg font-semibold ml-3">
                Blur Effects
              </Text>
            </View>
            <Text className="text-white/80">
              Beautiful glassmorphism design with backdrop blur and transparency.
            </Text>
          </View>

          <View className="bg-white/10 rounded-2xl p-6 border border-white/20">
            <View className="flex-row items-center mb-3">
              <Ionicons name="color-palette" size={24} color="#10b981" />
              <Text className="text-white text-lg font-semibold ml-3">
                Customizable
              </Text>
            </View>
            <Text className="text-white/80">
              Easy to customize colors, icons, and behaviors for your app's needs.
            </Text>
          </View>
        </View>
      </View>

      {/* Render the appropriate dock */}
      {currentDemo === 'basic' ? (
        <DockMenu items={basicDockItems} />
      ) : (
        <AdvancedDockMenu items={advancedDockItems} />
      )}
    </ScrollView>
  );
}