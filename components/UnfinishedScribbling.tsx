import { Color } from '@/models/Cake';
import {
  PaintStyle,
    Path,
    Skia,
} from '@shopify/react-native-skia';
import React from 'react';
import { SharedValue, useDerivedValue } from 'react-native-reanimated';

interface DraggableScribblingProps {
  color: Color,
  strokeWidth: number,
  sv: SharedValue<{path: string, boundingBox: { minX: number, minY: number, maxX: number, maxY: number }}>;
}

const DraggableScribbling = function ({
  color,
  strokeWidth,
  sv,
}: DraggableScribblingProps) {
  const path = useDerivedValue(() => {
    'worklet';
    return sv.value.path;
  });

  const derivedStrokePaint = useDerivedValue(() => {
      'worklet';
      const p = Skia.Paint();
      p.setColor(Skia.Color(color));
      p.setStrokeWidth(strokeWidth);
      p.setStyle(PaintStyle.Stroke);
      return p;
    });

  return (
    <Path 
      path={path}
      paint={derivedStrokePaint}
    />
  );
};

export default DraggableScribbling;