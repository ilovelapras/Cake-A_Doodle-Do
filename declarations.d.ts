declare module "*.svg" {
  import React from "react";
  import { SvgProps } from "react-native-svg";
  const content: React.FC<SvgProps>;
  export default content;
}

declare module 'react-native-color-palette' {
  import React from 'react';
  import { ViewStyle } from 'react-native';

  interface ColorPaletteProps {
    onChange: (color: string) => void;
    value: string;
    colors: string[];
    title?: string;
    style?: ViewStyle;
  }

  const ColorPalette: React.FC<ColorPaletteProps>;
  export default ColorPalette;