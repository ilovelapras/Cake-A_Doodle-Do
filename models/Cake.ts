// --------------------------------------------------------
// 1. Primitive Types
// --------------------------------------------------------

import { ImageResolvedAssetSource } from "react-native";

export type Dimensions = {
  width: number;
  height: number;
};

export type Color = string;

export type Transform = {
  x: number;
  y: number;
  rotation: number; // in radians (Skia standard) or degrees
  scale: number;
};

// --------------------------------------------------------
// 2. Decoration Types
// --------------------------------------------------------

export type DecorationTypes = 'Text' | 'Image' | 'Scribbling';

export interface BaseDecoration<T extends DecorationTypes> {
  // id: string; // UUID: Essential for React keys and deletion logic
  zIndex: number; // To handle layering (what sits on top of what)
  transform: Transform;
  readonly type: T;
}

export interface TextDecoration extends BaseDecoration<'Text'> {
  content: string;
  color: Color;
  fontSize: number;
  fontFamily: string; // Critical: Cursive vs Block affects the printer nozzle flow
}

export interface ImageDecoration extends BaseDecoration<'Image'> {
  readonly imageSource: 'remote' | 'local';
  readonly image: ImageResolvedAssetSource;
}

export interface ScribblingDecoration extends BaseDecoration<'Scribbling'> {
  readonly path: string;
  readonly color: Color;
  readonly strokeWidth: number;
  readonly boundingBox: {
    readonly minX: number;
    readonly minY: number;
    readonly maxX: number;
    readonly maxY: number;
  };
}

export type Decoration = TextDecoration | ImageDecoration | ScribblingDecoration;
export type WithoutTransform<T> = Omit<T, 'transform'>;

// --------------------------------------------------------
// 3. The Root Object
// --------------------------------------------------------

export type Cake = {
  id: string;
  meta: {
    name: string;
    createdAt: string; // ISO String
    updatedAt: string;
  };
  canvas: {
    shape: 'round' | 'square' | 'sheet';
    // Store physical dimensions in Millimeters. 
    // This connects the App pixels to the Real World printer.
    widthMM: number; 
    heightMM: number; 
    backgroundColor: Color; // The frosting base color
  };
  decorations: Record<Readonly<string>, Decoration>;
};