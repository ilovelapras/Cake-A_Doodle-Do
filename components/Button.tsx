import  { StyleSheet, TouchableOpacity } from "react-native";

type Props = {
  onPress: () => void;
  children?: React.ReactNode;
  style?: object,
}

export default function Button({onPress, children, style }: Props) {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress} activeOpacity={0.7}>
      {children}
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'black',
    padding: 18,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  }
})