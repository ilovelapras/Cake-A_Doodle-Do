import React from "react";
import { Text, TouchableOpacity, View } from 'react-native';


export function ColourPalette({ color, setColor }: { color: string; setColor: (color: string) => void }) {
  const colors = ['#C0392B', '#E74C3C', '#9B59B6', '#8E44AD', '#2980B9', '#561ecb'];

  return (
    <View style={{ padding: 10 }}>
      <Text>Select Color:</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {colors.map((c, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => setColor(c)}
            style={{
              width: 30,
              height: 30,
              backgroundColor: c,
              margin: 5,
              borderRadius: 15,
              borderWidth: color === c ? 2 : 0,
              borderColor: 'white'
            }}
          />
        ))}
      </View>
    </View>
  );

}