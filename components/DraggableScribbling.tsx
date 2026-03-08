import { Dimensions, ScribblingDecoration, Transform, WithoutTransform } from '@/models/Cake';
import {
    Group,
    PaintStyle,
    Path,
    Rect,
    Skia,
    StrokeCap
} from '@shopify/react-native-skia';
import React from 'react';
import { DerivedValue, useDerivedValue } from 'react-native-reanimated';

interface DraggableScribblingProps {
  decoration: WithoutTransform<ScribblingDecoration>;
  isSelected: boolean;
  transform: DerivedValue<Transform>;
}

const strokeWidth = 1.5;

const baseDashedPaint = Skia.Paint();
baseDashedPaint.setStyle(PaintStyle.Stroke);
baseDashedPaint.setStrokeWidth(strokeWidth);
baseDashedPaint.setColor(Skia.Color('rgba(0, 122, 255, 0.8)'));
baseDashedPaint.setPathEffect(Skia.PathEffect.MakeDash([6, 4], 0));

const baseStrokePaint = Skia.Paint();
baseStrokePaint.setStyle(PaintStyle.Stroke);

const padding = 12;

const DraggableScribbling = function ({
  decoration,
  isSelected,
  transform,
}: DraggableScribblingProps) {
  const [componentWidth, componentHeight] = componentSize(decoration);
  const componentCenter = { x: componentWidth / 2, y: componentHeight / 2 };
  
  const derivedPaint = useDerivedValue(() => {
    'worklet';
    const scale = transform.value.scale;
    const p = baseDashedPaint.copy();
    p.setStrokeWidth(strokeWidth / scale);
    p.setPathEffect(Skia.PathEffect.MakeDash([6 / scale, 4 / scale], 0));
    return p;
  });

  const derivedStrokePaint = useDerivedValue(() => {
    'worklet';
    const p = Skia.Paint();
    p.setColor(Skia.Color(decoration.color));
    p.setStrokeWidth(decoration.strokeWidth);
    p.setStyle(PaintStyle.Stroke);
    p.setStrokeCap(StrokeCap.Round)
    return p;
  });

  const derivedTransform = useDerivedValue(() => {
    'worklet';
  
    return [
      { translateX: transform.value.x - componentWidth / 2 },
      { translateY: transform.value.y - componentHeight / 2 },
      { rotate: transform.value.rotation },
      { scale: transform.value.scale }
    ];
  });

  const pathTransform = useDerivedValue(() => {
    'worklet';
    return [
      { translateX: - (decoration.boundingBox.minX + decoration.boundingBox.maxX)/2 + componentWidth/2 },
      { translateY: - (decoration.boundingBox.minY + decoration.boundingBox.maxY)/2 + componentHeight/2 },
    ];
  })
  
  const boundingBoxRect = Skia.XYWHRect(0, 0, componentWidth, componentHeight);

  return (
    <Group transform={derivedTransform} origin={componentCenter}>
      {isSelected && (
        <Rect rect={boundingBoxRect} paint={derivedPaint} />
      )}
      <Group transform={pathTransform}>
        <Path path={decoration.path} paint={derivedStrokePaint} />
      </Group>
    </Group>
  );
};

export default DraggableScribbling;

export function originalSize(decoration: WithoutTransform<ScribblingDecoration>): Dimensions {
  const width = decoration.boundingBox.maxX - decoration.boundingBox.minX;
  const height = decoration.boundingBox.maxY - decoration.boundingBox.minY;
  return { width, height };
}

export function componentSize(decoration: WithoutTransform<ScribblingDecoration>): [number, number] {
  const scribblingMetrics = originalSize(decoration);
  return [scribblingMetrics.width + padding * 2, 
    scribblingMetrics.height + padding * 2
  ];
}

export function allowedScale(decoration: WithoutTransform<ScribblingDecoration>, canvasSize: number): [number, number] {
  const scribblingMetrics = originalSize(decoration);
  const scribblingWidth = scribblingMetrics.width;
  const scribblingHeight = scribblingMetrics.height;
  
  // Prevent division by zero if there's no scribbling
  const maxDimension = Math.max(scribblingWidth, scribblingHeight, 1); 

  return [0.2, canvasSize / maxDimension];
}