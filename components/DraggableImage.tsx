import React from 'react';
import { Group, 
  PaintStyle, 
  Rect, 
  SkFont, 
  Skia, 
  Image as SkiaImage, 
  useImage
} from '@shopify/react-native-skia';
import { useDerivedValue, DerivedValue } from 'react-native-reanimated';
import { Dimensions, WithoutTransform, ImageDecoration, Transform } from '@/models/Cake';

interface DraggableImageProps {
  decoration: WithoutTransform<ImageDecoration>;
  isSelected: boolean;
  transform: DerivedValue<Transform>;
}

const strokeWidth = 1.5;

const baseDashedPaint = Skia.Paint();
baseDashedPaint.setStyle(PaintStyle.Stroke);
baseDashedPaint.setStrokeWidth(strokeWidth);
baseDashedPaint.setColor(Skia.Color('rgba(0, 122, 255, 0.8)'));
baseDashedPaint.setPathEffect(Skia.PathEffect.MakeDash([6, 4], 0));

const padding = 12;

const DraggableImage = function ({
  decoration,
  isSelected,
  transform,
}: DraggableImageProps) {
  const image = useImage(decoration.image.uri);
  const {width: originalWidth, height: originalHeight} = originalSize(decoration);
  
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
        <Rect rect={boundingBoxRect} paint={derivedPaint}/>
      )}
      {image === null && (
        <Rect 
          width={originalWidth}
          height={originalHeight}
          color={'lightblue'}
          x={padding}
          y={padding}
        />
      )}
      <SkiaImage
        width={decoration.image.width}
        height={decoration.image.height}
        image={image}
        x={padding}
        y={padding}
      />
    </Group>
  );
};

export default DraggableImage;

export function originalSize(decoration: WithoutTransform<ImageDecoration>): Dimensions {
  return decoration.image as Dimensions;
}

export function componentSize(decoration: WithoutTransform<ImageDecoration>): [number, number] {
  const imageMetrics = originalSize(decoration);
  return [imageMetrics.width + padding * 2, imageMetrics.height + padding * 2];
}

export function allowedScale(decoration: WithoutTransform<ImageDecoration>, canvasSize: number): [number, number] {
  const imageMetrics = originalSize(decoration);
  const imageWidth = imageMetrics.width;
  const imageHeight = imageMetrics.height;
  
  // Prevent division by zero if there's no image
  const maxDimension = Math.max(imageWidth, imageHeight, 1); 

  return [0.2, canvasSize / maxDimension];
}
