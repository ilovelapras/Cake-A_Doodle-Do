// FloatingActionMenu.tsx
import { Router } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { ActionMenu } from "./ActionMenu";
import PlusButton from "./PlusButton";

interface FloatingActionMenuProps {
  router: Router;
  imageModalVisible: boolean;
  setImageModalVisible: (visible: boolean) => void;
  setActiveTool: (tool: "brush" | "text" | "none") => void;
  setIsColorPaletteVisible: (visible: boolean) => void;
}

export const FloatingActionMenu: React.FC<FloatingActionMenuProps> = ({
  router,
  imageModalVisible,
  setImageModalVisible,
  setActiveTool,
  setIsColorPaletteVisible,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => {
    setIsOpen((prev) => !prev);
    // console.log("Plus button pressed");
  };

  return (
    <View >
      {/* Column: Plus button at top, menu dropping down below it */}
      <View style={styles.column}>
        <PlusButton isOpen={isOpen} onToggle={handleToggle} />
        <View style={{ marginTop: 26 }}>
          <ActionMenu
            router={router}
            isOpen={isOpen}
            imageModalVisible={imageModalVisible}
            setImageModalVisible={setImageModalVisible}
            setActiveTool={setActiveTool}
            setIsColorPaletteVisible={setIsColorPaletteVisible}
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  column: {
    // alignItems: "center",
  },
});


