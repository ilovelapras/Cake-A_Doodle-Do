import React from 'react';
import { Group, 
  PaintStyle, 
  Rect, 
  SkFont, 
  Skia, 
  Text as SkiaText 
} from '@shopify/react-native-skia';
import { useDerivedValue, DerivedValue } from 'react-native-reanimated';
import { WithoutTransform, TextDecoration, Transform } from '@/models/Cake';
import { Platform } from 'react-native';

interface DraggableTextProps {
  decoration: WithoutTransform<TextDecoration>;
  isSelected: boolean;
  transform: DerivedValue<Transform>;
  font: SkFont | null;
}

const strokeWidth = 1.5;

const baseDashedPaint = Skia.Paint();
baseDashedPaint.setStyle(PaintStyle.Stroke);
baseDashedPaint.setStrokeWidth(strokeWidth);
baseDashedPaint.setColor(Skia.Color('rgba(0, 122, 255, 0.8)'));
baseDashedPaint.setPathEffect(Skia.PathEffect.MakeDash([6, 4], 0));

const padding = 12;

const DraggableText = function ({
  decoration,
  isSelected,
  transform,
  font
}: DraggableTextProps) {
  const textMetrics = originalSize(font, decoration.content);
  const [componentWidth, componentHeight] = componentSize(decoration, font);
  const componentCenter = { x: componentWidth / 2, y: componentHeight / 2 };
  
  const derivedPaint = useDerivedValue(() => {
    'worklet';
    const scale = transform.value.scale;
    const p = baseDashedPaint.copy();
    p.setStrokeWidth(strokeWidth / scale);
    p.setPathEffect(Skia.PathEffect.MakeDash([6 / scale, 4 / scale], 0));
    return p;
  });

  const derivedTransform = useDerivedValue(() => {
    'worklet';
  
    return [
      {translateX: transform.value.x - componentWidth / 2},
      {translateY: transform.value.y - componentHeight / 2},
      {rotate: transform.value.rotation},
      {scale: transform.value.scale}
    ];
  });

  const boundingBoxRect = Skia.XYWHRect(0, 0, componentWidth, componentHeight);

  return (
    <Group transform={derivedTransform} origin={componentCenter}>
      {isSelected && (
        <Rect rect={boundingBoxRect} paint={derivedPaint} />
      )}
      {font === null && (
        <Rect 
          rect={textMetrics}
          color={'lightblue'}
          x={padding}
          y={padding - textMetrics.y}
        />
      )}
      <SkiaText
        font={font}
        text={decoration.content}
        color={decoration.color}
        x={padding}
        y={padding - textMetrics.y}
      />
    </Group>
  );
};

export default DraggableText;

export function originalSize(font: SkFont | null, text: string) {
  if (font === null) return { width: 0, height: 0, x: 0, y: 0 };
  const fontSize = font.getSize();
  if (Platform.OS === 'web') {
    return { width: text.length * fontSize * 0.6, height: fontSize * 1.5, x: 0, y: -fontSize * 0.8 };
  }
  return font.measureText(text);
}

export function componentSize(decoration: WithoutTransform<TextDecoration>, font: SkFont | null): [number, number] {
  const textMetrics = originalSize(font, decoration.content);
  return [textMetrics.width + padding * 2, textMetrics.height + padding * 2];
}

export function allowedScale(decoration: WithoutTransform<TextDecoration>, font: SkFont | null, canvasSize: number): [number, number] {
  const textMetrics = originalSize(font, decoration.content);
  const textWidth = textMetrics.width;
  const textHeight = textMetrics.height;
  
  // Prevent division by zero if there's no text
  const maxDimension = Math.max(textWidth, textHeight, 1); 

  return [0.2, canvasSize / maxDimension];
}
