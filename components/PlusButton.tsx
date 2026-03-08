// PlusButton.tsx
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { CircleButton } from "./CircleButton";

const BAR_THICKNESS = 1.5;
const SIZE = 18;

const PlusIcon = () => {
  return (
    <View style={styles.plusContainer}>
      <View style={styles.horizontalBar} />
      <View style={styles.verticalBar} />
    </View>
  );
};

interface PlusButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

const PlusButton: React.FC<PlusButtonProps> = ({ isOpen, onToggle }) => {
  const anim = useRef(new Animated.Value(isOpen ? 1 : 0)).current;

  // Whenever isOpen changes, animate the button
  useEffect(() => {
    Animated.timing(anim, {
      toValue: isOpen ? 1 : 0,
      duration: 200,
      useNativeDriver: false, // backgroundColor can't use native driver
    }).start();
  }, [isOpen, anim]);

  const rotation = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "45deg"],
  });

  const backgroundColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["black", "#D3D3D3"],
  });

  return (
    <Animated.View
      style={[
        styles.button,
        {
          backgroundColor,
          transform: [{ rotate: rotation }],
        },
      ]}
    >
      <CircleButton onPress={onToggle} size={60} color="transparent">
        <PlusIcon />
      </CircleButton>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 56,
    height: 56,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 100,
    shadowColor: "#000",
  },
  plusContainer: {
    width: SIZE,
    height: SIZE,
    position: "relative",
  },
  horizontalBar: {
    position: "absolute",
    top: "50%",
    left: 0,
    width: SIZE,
    height: BAR_THICKNESS,
    backgroundColor: "white",
    borderRadius: BAR_THICKNESS,
    transform: [{ translateY: -BAR_THICKNESS / 2 }],
  },
  verticalBar: {
    position: "absolute",
    left: "50%",
    top: 0,
    width: BAR_THICKNESS,
    height: SIZE,
    backgroundColor: "white",
    borderRadius: BAR_THICKNESS,
    transform: [{ translateX: -BAR_THICKNESS / 2 }],
  },
});

export default PlusButton;
