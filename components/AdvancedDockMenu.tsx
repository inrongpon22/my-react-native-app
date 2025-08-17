import React, { useRef } from 'react';
import { View, TouchableOpacity, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

interface DockItem {
  id: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color?: string;
}

interface AdvancedDockMenuProps {
  items: DockItem[];
  className?: string;
}

const { width: screenWidth } = Dimensions.get('window');

export default function AdvancedDockMenu({ items, className = '' }: AdvancedDockMenuProps) {
  const scaleValues = useRef(items.map(() => new Animated.Value(1))).current;
  const translateYValues = useRef(items.map(() => new Animated.Value(0))).current;

  const handlePressIn = (index: number) => {
    Animated.parallel([
      Animated.spring(scaleValues[index], {
        toValue: 1.3,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
      Animated.spring(translateYValues[index], {
        toValue: -10,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
    ]).start();
  };

  const handlePressOut = (index: number) => {
    Animated.parallel([
      Animated.spring(scaleValues[index], {
        toValue: 1,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
      Animated.spring(translateYValues[index], {
        toValue: 0,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
    ]).start();
  };

  return (
    <View className={`absolute bottom-8 self-center ${className}`}>
      <BlurView
        intensity={100}
        tint="systemMaterialLight"
        className="flex-row items-center justify-center px-6 py-4 rounded-3xl bg-white/10 border border-white/20 shadow-2xl"
        style={{
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 10 },
          shadowOpacity: 0.3,
          shadowRadius: 20,
          elevation: 20,
        }}
      >
        {items.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            onPress={item.onPress}
            onPressIn={() => handlePressIn(index)}
            onPressOut={() => handlePressOut(index)}
            className="mx-1.5"
            activeOpacity={0.8}
          >
            <Animated.View
              style={{
                transform: [
                  { scale: scaleValues[index] },
                  { translateY: translateYValues[index] },
                ],
              }}
              className="w-14 h-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm"
            >
              <Ionicons
                name={item.icon}
                size={26}
                color={item.color || "#1f2937"}
              />
            </Animated.View>
          </TouchableOpacity>
        ))}
      </BlurView>
    </View>
  );
}