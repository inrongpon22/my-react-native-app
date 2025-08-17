# NativeWind Dock Menu Components

Beautiful, animated dock menu components built with NativeWind and React Native.

## Components

### DockMenu
Basic dock menu with scale animations and blur effects.

### AdvancedDockMenu  
Enhanced dock menu with scale + translate animations and colored icons.

## Usage

```tsx
import DockMenu from './components/DockMenu';

const dockItems = [
  {
    id: "home",
    icon: "home" as const,
    onPress: () => console.log("Home pressed"),
  },
  {
    id: "search", 
    icon: "search" as const,
    onPress: () => console.log("Search pressed"),
  },
];

<DockMenu items={dockItems} />
```

## Features

- ✨ Smooth spring animations
- 🎨 Glassmorphism design with blur effects
- 📱 Touch feedback and haptics
- 🎯 Customizable icons and colors
- 🔧 TypeScript support
- 📐 Responsive design

## Requirements

- NativeWind
- Expo Vector Icons
- Expo Blur
- React Native Reanimated