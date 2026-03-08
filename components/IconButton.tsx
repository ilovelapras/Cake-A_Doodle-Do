import Button from "@/components/Button";
import { Image, ImageSourcePropType, StyleSheet } from "react-native"

type Props = {
  source?: ImageSourcePropType | undefined;
  onPress: () => void;
  style?: object;
  imageStyle?: object;
}

export default function IconButton({ source, onPress, style, imageStyle }: Props) {
  return (
    <Button onPress={onPress} style={style}>
      <Image source={source} style={imageStyle} />
    </Button>
  )
}