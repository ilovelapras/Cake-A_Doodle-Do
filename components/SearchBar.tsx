import { useState } from 'react';
import { StyleSheet, View, TextInput, Image, Pressable } from 'react-native'

import SearchIcon from '@/assets/images/Search.svg'

type Props = {
  defaultText?: string,
  onSearch: (input: string) => void,
  
}

export default function SearchBar({ defaultText, onSearch }: Props) {
  const [text, setText] = useState('');

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => onSearch(text)}
      >
        <SearchIcon />
      </Pressable>
      <TextInput
        value={text}
        onChangeText={(new_text) => { setText(new_text) }}
        placeholder={defaultText || "Search..."}
        style={[styles.textInput
        ]}
        onSubmitEditing={() => onSearch(text)}
        returnKeyType='search'
        placeholderTextColor={'#b8b8b8'}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    height: 44,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    paddingTop: 8,
    paddingBottom: 8,
    paddingLeft: 12,
    paddingRight: 16,
    flexDirection: "row",
    gap: 12,
  },
  textInput: {
    fontFamily: "Inter-Medium",
    fontSize: 16,
    width: "100%",
  },
})