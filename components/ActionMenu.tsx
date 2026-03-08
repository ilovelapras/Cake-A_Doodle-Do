import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { Router } from "expo-router";
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { CircleButton } from "./CircleButton";

export interface ActionMenuProps {
  router: Router;
  isOpen: boolean; // controlled from parent
  imageModalVisible: boolean;
  setImageModalVisible: (visible: boolean) => void;
  setActiveTool: (tool: "brush" | "text" | "none") => void;
  setIsColorPaletteVisible: (visible: boolean) => void;
}

const BUTTON_GAP = 26;

export const ActionMenu: React.FC<ActionMenuProps> = ({ router, isOpen, imageModalVisible, setImageModalVisible, setActiveTool, setIsColorPaletteVisible }) => {
  // One animation pair per button
  const buttons = 4;
  const animations = useRef(
    Array.from({ length: buttons }).map(() => ({
      opacity: new Animated.Value(0),
      translateY: new Animated.Value(-10),
    }))
  ).current;

  useEffect(() => {
    const anims = animations.map((anim, index) =>
      Animated.parallel([
        Animated.timing(anim.opacity, {
          toValue: isOpen ? 1 : 0,
          duration: 220,
          delay: isOpen ? index * 60 : 0, // stagger only when opening
          useNativeDriver: true,
        }),
        Animated.timing(anim.translateY, {
          toValue: isOpen ? 0 : -10, // comes down slightly
          duration: 220,
          delay: isOpen ? index * 60 : 0,
          useNativeDriver: true,
        }),
      ])
    );

    if (isOpen) {
      Animated.stagger(60, anims).start();
    } else {
      // Close all without stagger so it feels snappy
      Animated.parallel(anims).start();
    }
  }, [isOpen, animations]);

  return (
    <View
      style={styles.menuContainer}
      // Disable touches when closed so they don’t accidentally trigger
      pointerEvents={isOpen ? "auto" : "none"}
    >
      {/* 1 – Text */}
      <Animated.View
        style={[
          styles.animatedItem,
          {
            opacity: animations[0].opacity,
            transform: [{ translateY: animations[0].translateY }],
          },
        ]}
      >
        <CircleButton onPress={() => {
          setActiveTool("text");
          setIsColorPaletteVisible(true);
        }} size={56} color="black">
          <Ionicons name="text-sharp" size={24} color="white" />
        </CircleButton>
      </Animated.View>

      {/* 2 – Camera */}
      <Animated.View
        style={[
          styles.animatedItem,
          {
            opacity: animations[1].opacity,
            transform: [{ translateY: animations[1].translateY }],
          },
        ]}
      >
        <CircleButton onPress={() => { setImageModalVisible(!imageModalVisible) }} size={56} color="black">
          <MaterialCommunityIcons
            name="camera-outline"
            size={24}
            color="white"
          />
        </CircleButton>
      </Animated.View>

      {/* 3 – Pencil */}
      <Animated.View
        style={[
          styles.animatedItem,
          {
            opacity: animations[2].opacity,
            transform: [{ translateY: animations[2].translateY }],
          },
        ]}
      >
        <CircleButton onPress={() => {
          setActiveTool("brush");
          setIsColorPaletteVisible(true);
        }} size={56}>
          <Octicons name="pencil" size={24} color="white" />
        </CircleButton>
      </Animated.View>

      {/* 4 – Lightbulb */}
      <Animated.View
        style={[
          styles.animatedItem,
          {
            opacity: animations[3].opacity,
            transform: [{ translateY: animations[3].translateY }],
          },
        ]}
      >
        <CircleButton onPress={() => { }} size={56} color="black">
          <MaterialCommunityIcons
            name="lightbulb-outline"
            size={24}
            color="white"
          />
        </CircleButton>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  menuContainer: {
    elevation: 999,
    // flexDirection: "column",
    // alignItems: "center",
  },
  animatedItem: {
    marginBottom: BUTTON_GAP,
  },
});
