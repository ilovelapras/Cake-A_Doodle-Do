// App.tsx
import 'react-native-get-random-values'; // <-- ADD THIS LINE AT THE VERY TOP

import React, { useState } from 'react';
import { Button, Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { v4 as uuidv4 } from 'uuid';

import FCanvas from '@/components/Canvas';
import { Color, Decoration, ImageDecoration, ScribblingDecoration, TextDecoration, Transform, WithoutTransform } from '@/models/Cake';
import { useSharedValue } from 'react-native-reanimated';

import { ColourPalette } from '@/components/ColourPalette';
// =================================================================
// 3. MAIN APP (The test environment)
// =================================================================
const screenWidth = Dimensions.get('window').width;
const CANVAS_SIZE = screenWidth * 0.9; // Make canvas responsive

const IMAGE_FILE = require('@/assets/images/favicon.png');

type SelectMode = {
  type: 'select';
  selectedId: string;
} | {
  type: 'scribble';
  color: Color;
  strokeWidth: number;
  isScribbling: boolean;
} | {
  type: 'none';
};

export default function App() {
  const [decorations, setDecorations] = useState<Record<string, WithoutTransform<Decoration>>>({});
  const [selectMode, setSelectMode] = useState<SelectMode>({ type: 'none' });

  const [selectedColor, setSelectedColor] = useState<string>("#561ecb");

  const [maxZIndex, setMaxZIndex] = useState(0);
  const transformsSV = useSharedValue<Record<string, Transform>>({});

  const handleAddText = () => {
    setMaxZIndex(maxZIndex + 1);
    const id = uuidv4();
    const newText: WithoutTransform<TextDecoration> = {
      type: 'Text',
      content: 'Draggable Text',
      color: selectedColor, // Palette Color
      fontSize: 20,
      fontFamily: '',
      zIndex: maxZIndex,
    };
    transformsSV.value = { ...transformsSV.value, [id]: { x: CANVAS_SIZE / 2, y: CANVAS_SIZE / 2, scale: 1, rotation: 0 } };
    setDecorations(prev => ({ ...prev, [id]: newText }));
  };

  const handleAddImage = () => {
    // 1. Resolve the static asset to get its properties
    const imageSource = Image.resolveAssetSource(IMAGE_FILE);

    if (!imageSource) {
      console.error("Failed to resolve image source.");
      return;
    }

    setMaxZIndex(maxZIndex + 1);

    const id = uuidv4();
    // 2. Create the new ImageDecoration with the correct data
    const newImage: WithoutTransform<ImageDecoration> = {
      type: 'Image',
      // The `uri` is what Skia's useImage needs
      imageSource: 'local',
      image: imageSource,
      // Ensure new items appear on top
      zIndex: maxZIndex,
    };
    transformsSV.value = { ...transformsSV.value, [id]: { x: CANVAS_SIZE / 2, y: CANVAS_SIZE / 2, scale: 1, rotation: 0 } };
    setDecorations(prev => ({ ...prev, [id]: newImage }));
  };

  const handleEnterScribbling = () => {
    setSelectMode({
      type: 'scribble',
      color: selectedColor, //PaletteColor
      strokeWidth: 5,
      isScribbling: false
    });
  };

  const handleExitScribbling = () => {
    setSelectMode({ type: 'none' });
  };


  // Function that  applies to selected text
  const updateSelectedColor = (color: string) => {
    setSelectedColor(color);

    // Update scribble color if in scribble mode
    if (selectMode.type === 'scribble') {
      setSelectMode(prev => ({
        ...prev,
        color: color
      }));
    }
    // Automatically update selected text color if a text element is selected
    else if (selectMode.type === 'select') {
      const selectedId = selectMode.selectedId;
      const selectedDeco = decorations[selectedId];

      // Check if it's a text element
      if (selectedDeco && selectedDeco.type === 'Text') {
        // Update the decoration with new color
        setDecorations(prev => ({
          ...prev,
          [selectedId]: {
            ...selectedDeco,
            color: color
          }
        }));
      }
    }
  };


  const addScribbling = ({ color, strokeWidth, path, boundingBox }: { color: Color, strokeWidth: number, path: string, boundingBox: { minX: number, minY: number, maxX: number, maxY: number } }) => {
    setMaxZIndex(maxZIndex + 1);
    const id = uuidv4();
    const newScribble: WithoutTransform<ScribblingDecoration> = {
      type: 'Scribbling',
      zIndex: maxZIndex,
      color,
      path,
      strokeWidth,
      boundingBox,
    };
    transformsSV.value = { ...transformsSV.value, [id]: { x: (boundingBox.maxX + boundingBox.minX) / 2, y: (boundingBox.maxY + boundingBox.minY) / 2, scale: 1, rotation: 0 } };
    setDecorations(prev => ({ ...prev, [id]: newScribble }));
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>Draggable Text Test</Text>


          {/* Color Palette Section */}
          <View style={styles.colorSection}>
            <Text style={styles.sectionTitle}>Selected Color: {selectedColor}</Text>
            <View style={styles.paletteContainer}>
              <ColourPalette
                color={selectedColor}
                setColor={updateSelectedColor}
              />
            </View>
          </View>

          <FCanvas
            decorations={decorations}
            transformsSV={transformsSV}
            selectMode={selectMode}
            setSelectMode={setSelectMode}
            canvasSize={CANVAS_SIZE}
            addScribbling={addScribbling}
          />

          <View style={styles.controls}>
            <Button title="Add Text" onPress={handleAddText} />
          </View>

          <View style={styles.controls}>
            <Button title="Clear All" onPress={() => {
              setSelectMode({ type: 'none' });
              setDecorations({});
            }} />
          </View>

          <View style={styles.controls}>
            <Button title="Add Image" onPress={handleAddImage} />
          </View>

          <View style={styles.controls}>
            {selectMode.type !== 'scribble' ? (
              <Button title="Start Scribbling" onPress={handleEnterScribbling} />
            ) : (
              <Button title="Exit Scribbling Mode" onPress={handleExitScribbling} />
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </GestureHandlerRootView>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 20,
  },
  canvasContainer: {
    width: CANVAS_SIZE,
    height: CANVAS_SIZE,
    backgroundColor: 'white',
    borderRadius: CANVAS_SIZE / 2, // Make it circular like a cake
    borderWidth: 2,
    borderColor: '#ccc',
    overflow: 'hidden', // Important for keeping text inside the circle visually
  },
  controls: {
    marginTop: 30,
  },

  // Color Palette Styles
  colorSection: {
    width: '90%',
    alignItems: 'center',
    marginVertical: 10,
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 8,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  paletteContainer: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 10,
  },
  //Scroll container
  scrollContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
});