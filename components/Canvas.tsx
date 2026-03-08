import DraggableScribbling, { allowedScale as scribblingAllowedScale, componentSize as scribblingComponentSize } from "@/components/DraggableScribbling";
import DraggableText, { allowedScale as textComponentScale, componentSize as textComponentSize } from "@/components/DraggableText";
import { Color, Decoration, ImageDecoration, ScribblingDecoration, TextDecoration, Transform, WithoutTransform } from "@/models/Cake";
import { Canvas, SkFont, useFont } from "@shopify/react-native-skia";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { runOnJS, SharedValue, useAnimatedStyle, useDerivedValue, useSharedValue } from "react-native-reanimated";
import DraggableImage, { allowedScale as imageAllowedScale, componentSize as imageComponentSize } from "./DraggableImage";
import UnfinishedScribbling from "./UnfinishedScribbling";

type ScribblingMode = {
  type: 'scribble';
  color: Color;
  strokeWidth: number;
  isScribbling: boolean;
}

type SelectMode = {
  type: 'select';
  selectedId: string;
} | ScribblingMode | {
  type: 'none';
};

type Props = {
  decorations: Record<string, WithoutTransform<Decoration>>;
  transformsSV: SharedValue<Record<string, Transform>>;
  selectMode: SelectMode;
  setSelectMode: (selectmode: SelectMode) => void;
  canvasSize: number;
  addScribbling: (scribbling: { color: Color, strokeWidth: number, path: string, boundingBox: { minX: number, minY: number, maxX: number, maxY: number } }) => void;
}

const updateTransformsSV = (transformsSV: SharedValue<Record<string, Transform>>, id: string, newTransform: Transform) => {
  'worklet';

  transformsSV.value = {
    ...transformsSV.value,
    [id]: newTransform,
  };
};

const getComponentSize = (deco: WithoutTransform<Decoration>, font: SkFont | null): [number, number] => {
  switch (deco.type) {
    case "Text":
      return textComponentSize(deco as WithoutTransform<TextDecoration>, font);
    case "Image":
      return imageComponentSize(deco as WithoutTransform<ImageDecoration>);
    case "Scribbling":
      return scribblingComponentSize(deco as WithoutTransform<ScribblingDecoration>);
    default:
      throw new Error(`Unknown decoration type: ${deco.type}`);
  }
}

const getAllowedScale = (deco: WithoutTransform<Decoration>, font: SkFont | null, canvasSize: number) => {
  switch (deco.type) {
    case "Text":
      return textComponentScale(deco as WithoutTransform<TextDecoration>, font, canvasSize);
    case "Image":
      return imageAllowedScale(deco as WithoutTransform<ImageDecoration>, canvasSize);
    case "Scribbling":
      return scribblingAllowedScale(deco as WithoutTransform<ScribblingDecoration>, canvasSize);
    default:
      throw new Error(`Unknown decoration type: ${deco.type}`);
  }
}

const TapGestureHandler = ({ id, deco, transformsSV, onSelect, font }: {
  id: string;
  deco: WithoutTransform<Decoration>;
  transformsSV: SharedValue<Record<string, Transform>>;
  onSelect: (id: string | null) => void;
  font: SkFont | null;
}) => {
  const [componentWidth, componentHeight] = getComponentSize(deco, font);

  const tapGesture = Gesture.Tap()
    .onStart(() => {
      'worklet';
      runOnJS(onSelect)(id);
    });

  const animatedStyle = useAnimatedStyle(() => {
    const decoTransform = transformsSV.value[id] ?? { x: 0, y: 0, scale: 1, rotation: 0 };
    return {
      width: componentWidth,
      height: componentHeight,
      left: decoTransform.x - (componentWidth / 2),
      top: decoTransform.y - (componentHeight / 2),
      transform: [
        { rotate: `${decoTransform.rotation}rad` },
        { scale: decoTransform.scale },
      ],
    }
  })

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View style={[{
        position: 'absolute',
      }, animatedStyle]} />
    </GestureDetector>
  );
};

const TransformGestureDectector = ({ id, deco, transformsSV, onSelect, font, canvasSize }: {
  id: string,
  deco: WithoutTransform<Decoration>,
  transformsSV: SharedValue<Record<string, Transform>>,
  onSelect: (id: string | null) => void,
  font: SkFont | null;
  canvasSize: number;
}) => {
  const startTransform = useSharedValue<Transform>({ x: 0, y: 0, scale: 1, rotation: 0 });
  const decoTransform = useDerivedValue(() => {
    'worklet';
    return transformsSV.value[id] ?? { x: 0, y: 0, scale: 1, rotation: 0 };
  });

  const scaleConfig = getAllowedScale(deco, font, canvasSize);
  const [width, height] = getComponentSize(deco, font);

  const onGestureBegin = () => {
    'worklet';
    startTransform.value = decoTransform.value;
  };

  const dragGesture = Gesture.Pan()
    .onBegin(onGestureBegin)
    .onUpdate((e) => {
      'worklet';
      let nX = startTransform.value.x + e.translationX;
      let nY = startTransform.value.y + e.translationY;

      const distance = Math.sqrt((nX - canvasSize / 2) ** 2 + (nY - canvasSize / 2) ** 2);
      if (distance > canvasSize / 2) {
        const ratio = (canvasSize / 2) / distance;
        nX = (nX - canvasSize / 2) * ratio + canvasSize / 2;
        nY = (nY - canvasSize / 2) * ratio + canvasSize / 2;
      }

      updateTransformsSV(transformsSV, id, { ...decoTransform.value, x: nX, y: nY });
    });

  const pinchGesture = Gesture.Pinch()
    .onBegin(onGestureBegin)
    .onUpdate((e) => {
      'worklet';
      const newScale = startTransform.value.scale * e.scale;

      const clampedScale = Math.max(scaleConfig[0], Math.min(newScale, scaleConfig[1]));

      updateTransformsSV(transformsSV, id, { ...decoTransform.value, scale: clampedScale });
    });

  const rotateGesture = Gesture.Rotation()
    .onBegin(onGestureBegin)
    .onUpdate((e) => {
      'worklet';
      const newRotation = startTransform.value.rotation + e.rotation;

      updateTransformsSV(transformsSV, id, { ...decoTransform.value, rotation: newRotation });
    });

  const tapGesture = Gesture.Tap()
    .onEnd((e) => {
      'worklet';

      // SAFETY CHECK: Did we tap the Item or the Background?
      // Even with Exclusive, if I tap the item without moving, this fires.
      // We generally DON'T want to deselect if the user taps the item itself.

      const t = decoTransform.value;
      const dx = e.x - t.x;
      const dy = e.y - t.y;

      // Un-rotate tap point
      const cos = Math.cos(-t.rotation);
      const sin = Math.sin(-t.rotation);
      const rx = dx * cos - dy * sin;
      const ry = dx * sin + dy * cos;

      // Check bounds
      const halfWidth = (width * t.scale) / 2;
      const halfHeight = (height * t.scale) / 2;
      const isInside = Math.abs(rx) < halfWidth && Math.abs(ry) < halfHeight;

      if (!isInside) {
        // Only deselect if we hit the empty background
        runOnJS(onSelect)(null);
      }
    });


  const composedGesture = Gesture.Exclusive(Gesture.Simultaneous(dragGesture, pinchGesture, rotateGesture), tapGesture);

  return (<GestureDetector gesture={composedGesture}>
    <View style={{ ...StyleSheet.absoluteFillObject, }} />
  </GestureDetector>);
}

const DispatchDecoration = ({ id, deco, selectMode, transformsSV, font }: {
  id: string,
  deco: WithoutTransform<Decoration>,
  selectMode: SelectMode,
  transformsSV: SharedValue<Record<string, Transform>>,
  font: SkFont | null
}) => {
  const transform = useDerivedValue(() => {
    'worklet';

    return transformsSV.value[id] ?? { x: 0, y: 0, scale: 1, rotation: 0 };
  });

  switch (deco.type) {
    case "Text":
      return (
        <DraggableText
          decoration={deco as WithoutTransform<TextDecoration>}
          isSelected={selectMode?.type === 'select' && selectMode.selectedId === id}
          font={font}
          transform={transform}
        />);
    case "Image":
      return (
        <DraggableImage
          decoration={deco as WithoutTransform<ImageDecoration>}
          isSelected={selectMode?.type === 'select' && selectMode.selectedId === id}
          transform={transform}
        />);
    case "Scribbling":
      return (
        <DraggableScribbling
          decoration={deco as WithoutTransform<ScribblingDecoration>}
          isSelected={selectMode?.type === 'select' && selectMode.selectedId === id}
          transform={transform}
        />);
    default:
      throw new Error(`Unknown decoration type: ${deco.type}`);
  }
};

const ScribblingGestureDetector = ({ selectMode, onStart, onEnd, canvasSize, currentStroke }: {
  selectMode: ScribblingMode;
  onStart: () => void;
  onEnd: () => void;
  canvasSize: number;
  currentStroke: SharedValue<{ path: string, boundingBox: { minX: number, minY: number, maxX: number, maxY: number } }>;
}) => {
  const state = useSharedValue<'started' | 'stopped' | 'reset'>('started');
  const updateStroke = (x: number, y: number) => {
    'worklet';
    if (!selectMode.isScribbling) {
      return;
    }
    if (x < 0 || y < 0 || x > canvasSize || y > canvasSize) {
      runOnJS(onEnd)();
      state.value = 'stopped';
      return;
    }
    currentStroke.modify(value => {
      value.path += value.path.length === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
      value.boundingBox = {
        minX: Math.min(value.boundingBox.minX, x),
        minY: Math.min(value.boundingBox.minY, y),
        maxX: Math.max(value.boundingBox.maxX, x),
        maxY: Math.max(value.boundingBox.maxY, y),
      };
      return value;
    });
  }

  const dragGesture = Gesture.Pan()
    .onBegin((e) => {
      'worklet';
      runOnJS(onStart)();
      updateStroke(e.x, e.y);
    })
    .onUpdate((e) => {
      'worklet';
      updateStroke(e.x, e.y);
    })
    .onEnd(() => {
      'worklet';
      runOnJS(onEnd)();
    });
  return (<GestureDetector gesture={dragGesture}>
    <View style={{ ...StyleSheet.absoluteFillObject, }} />
  </GestureDetector>);
}

export default function FCanvas({ decorations, transformsSV, selectMode: selectMode, setSelectMode, canvasSize, addScribbling }: Props) {
  const font = useFont(require('@/assets/fonts/COMIC.ttf'));

  const currentStroke = useSharedValue({ path: "", boundingBox: { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity } });

  const decorationRenderers = [];
  const gestureHandlers = [];

  for (const [id, deco] of Object.entries(decorations).sort((a, b) => a[1].zIndex - b[1].zIndex)) {
    decorationRenderers.push(<DispatchDecoration
      key={id}
      id={id}
      deco={deco}
      selectMode={selectMode}
      transformsSV={transformsSV}
      font={font} />);
    (selectMode.type === 'none') && gestureHandlers.push(<TapGestureHandler
      key={id} id={id} transformsSV={transformsSV}
      deco={deco}
      onSelect={(id: string | null) => id ? setSelectMode({ type: 'select', selectedId: id }) : setSelectMode({ type: 'none' })}
      font={font} />);
  }

  return (
    <View style={[styles.canvasContainer, {
      width: canvasSize, height: canvasSize, borderRadius: canvasSize / 2
    }]}>

      {/* Layer 1: The Rendering Layer */}
      <Canvas style={{ flex: 1 }}>
        {decorationRenderers}
        {selectMode.type === 'scribble' && selectMode.isScribbling &&
          <UnfinishedScribbling {...selectMode} sv={currentStroke} />}
      </Canvas>

      {selectMode.type === 'select' && <TransformGestureDectector
        id={selectMode.selectedId}
        deco={decorations[selectMode.selectedId]}
        transformsSV={transformsSV}
        onSelect={(id: string | null) => id ? setSelectMode({ type: 'select', selectedId: id }) : setSelectMode({ type: 'none' })}
        font={font}
        canvasSize={canvasSize} />}

      {selectMode.type === 'none' && gestureHandlers}

      {selectMode.type === 'scribble' && <ScribblingGestureDetector
        selectMode={selectMode}
        canvasSize={canvasSize}
        onStart={() => setSelectMode({ ...selectMode, isScribbling: true })}
        onEnd={() => {
          addScribbling({ ...currentStroke.value, ...selectMode as { color: string, strokeWidth: number } });
          setSelectMode({ ...selectMode, isScribbling: false });
          currentStroke.value = { path: "", boundingBox: { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity } };
        }}
        currentStroke={currentStroke} />}
    </View>
  );
}

const styles = StyleSheet.create({
  canvasContainer: {
    backgroundColor: 'white',
    borderWidth: 2,
    borderColor: '#ccc',
    overflow: 'hidden',
    position: 'relative',
  },
});