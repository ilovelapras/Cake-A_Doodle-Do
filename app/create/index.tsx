import ArrowIcon from "@/assets/images/arrow_back.svg";
import NextBtn from "@/assets/images/NextBtn.svg";
import { ColourPalette } from "@/components/ColourPalette";
import { FloatingActionMenu } from "@/components/FloatingActionMenu";
import ImageModal from "@/components/ImageModal";
import SubmitModal from "@/components/SubmitModal";
import { router, useLocalSearchParams } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const SizeToggle = () => {
  const [selected, setSelected] = useState("8");

  return (
    <View style={styles.optioncontainer}>
      <TouchableOpacity
        style={[styles.option, selected === "8" && styles.selectedOption]}
        onPress={() => setSelected("8")}
        activeOpacity={0.7}
      >
        <Text style={[styles.text, selected === "8" && styles.selectedText]}>8'</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, selected === "12" && styles.selectedOption]}
        onPress={() => setSelected("12")}
        activeOpacity={0.7}
      >
        <Text style={[styles.text, selected === "12" && styles.selectedText]}>12'</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function Index() {
  // Arrow icon just a placeholder, no implementation yet
  // Next button just a placeholder, no implementation yet
  const [imageModalVisible, setImageModalVisible] = useState(false);
  const params = useLocalSearchParams();
  const [submitModalVisible, setSubmitModalVisible] = useState(false)
  const [color, setColor] = useState<string>("#561ecb");
  const [activeTool, setActiveTool] = useState<"brush" | "text" | "none">("none");
  const [isColorPaletteVisible, setIsColorPaletteVisible] = useState(false);

  return (
    <View style={styles.body}>
      <View style={styles.box1}>

        <ArrowIcon height={40} width={40} style={{ paddingTop: 50 }} />
        <View style={{ zIndex: 5 }}>
          <FloatingActionMenu
            router={router}
            imageModalVisible={imageModalVisible}
            setImageModalVisible={setImageModalVisible}
            setActiveTool={setActiveTool}
            setIsColorPaletteVisible={setIsColorPaletteVisible}
          />
        </View>

      </View>

      {/* Colour Palette*/}
      {isColorPaletteVisible && activeTool !== "none" && (
        <View style={{
          position: 'absolute',
          top: 150,           // Explicit vertical position
          left: 20,           // Explicit horizontal position
          zIndex: 1000,       // High z-index to appear on top
          backgroundColor: 'lightgray', // Visible background for debugging
          padding: 10,        // Some padding to make it visible
          borderRadius: 8,    // Rounded corners for visibility
        }}>
          <Text>Palette Active: {activeTool}</Text>
          <ColourPalette
            color={color}
            setColor={setColor}
          />
        </View>
      )}

      {/* Cake editor*/}
      <View style={styles.column}>
        <Image
          source={require("@/assets/images/cake.png")}
          style={styles.cakeImage}
          resizeMode="contain" />
        <SizeToggle />
      </View>

      <View style={{ flex: 1, alignItems: 'flex-end', justifyContent: 'center', paddingRight: 20, paddingBottom: 40 }}>
        <NextBtn onPress={() => setSubmitModalVisible(true)} />
      </View>
      <ImageModal modalVisible={imageModalVisible} setModalVisible={setImageModalVisible} />
      <SubmitModal modalVisible={submitModalVisible} setModalVisible={setSubmitModalVisible} />





    </View>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
  box1: { flex: 1, marginTop: 60, alignContent: 'center', flexDirection: 'row', justifyContent: 'space-between', paddingLeft: 20, paddingRight: 20 },
  column: {
    flex: 3,
    // marginTop: 200,
    padding: 16,
    alignItems: 'center',

  },
  optioncontainer: {
    flexDirection: "row",
    backgroundColor: "#C9C9C9",
    borderRadius: 40,
    width: "25%",
    height: "10%",
    padding: 4,
  },
  option: {
    flex: 1,
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40,
  },
  selectedOption: {
    backgroundColor: "white",
  },
  text: {
    fontSize: 12,
    fontWeight: "600",
    color: "black",
  },
  selectedText: {
    color: "black",
  },
  cakeImage: {
    width: "100%",
    padding: 20,
    borderRadius: 160,             // Makes the cake image circular
  }
} as const);