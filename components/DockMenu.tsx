import React from 'react';
import { View, TouchableOpacity, Animated } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface DockItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

interface DockMenuProps {
  items: DockItem[];
  className?: string;
}

export default function DockMenu({ items, className = '' }: DockMenuProps) {
  const scaleValues = items.map(() => new Animated.Value(1));

  const handlePressIn = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 1.2,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = (index: number) => {
    Animated.spring(scaleValues[index], {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <View className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 ${className}`}>
      <BlurView
        intensity={80}
        tint="light"
        className="flex-row items-center justify-center px-4 py-3 rounded-2xl bg-white/20 border border-white/30 shadow-lg"
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            onPress={item.onPress}
            onPressIn={() => handlePressIn(index)}
            onPressOut={() => handlePressOut(index)}
            className="mx-2"
            activeOpacity={0.7}
          >
            <Animated.View
              style={{
                transform: [{ scale: scaleValues[index] }],
              }}
              className="w-12 h-12 items-center justify-center rounded-xl bg-white/10"
            >
              <Ionicons
                name={item.icon}
                size={24}
                color="#333"
              />
            </Animated.View>
          </TouchableOpacity>
        ))}
      </BlurView>
    </View>
  );
}