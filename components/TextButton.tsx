import Button from "@/components/Button";
import { Text, StyleSheet } from "react-native"

type Props = {
    title: string;
    onPress: () => void;
    style?: object;
    textStyle?: object;
}

export default function TextButton({title, onPress, style, textStyle }: Props) {
    return (
        <Button onPress={onPress} style={style}>
            <Text style={[styles.text, textStyle]}>{title}</Text>
        </Button>
    )
}

const styles = StyleSheet.create({
    text: {
        fontSize: 16,
        color: 'white',
        lineHeight: 20,
    }
});