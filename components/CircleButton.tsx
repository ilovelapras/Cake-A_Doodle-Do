import React, { ReactNode } from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface CircleButtonProps {
  size?: number;                // button size
  color?: string;               // background color
  onPress?: () => void;         // tap handler
  children: ReactNode;          // icon or custom content
  style?: ViewStyle | ViewStyle[];
}

export const CircleButton: React.FC<CircleButtonProps> = ({
  size = 56,
  color = "black",
  onPress,
  children,
  style,
}) => {
  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <TouchableOpacity
        style={[
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            backgroundColor: color,
            alignItems: "center",
            justifyContent: "center",
          },
          styles.button,
          style,
        ]}
        activeOpacity={0.8}
        onPress={onPress}
      >
        {children}
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    // backgroundColor: 'black',
    width: 56,  // Adjust size as needed
    height: 56, // Adjust size as needed
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 100, // To make it a circle
    shadowColor: '#000',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.25)',
  },
});
