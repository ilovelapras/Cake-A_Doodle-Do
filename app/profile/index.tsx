import { router } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
  <View style={styles.container}>
    <Text style={styles.title}>Dummy profile page</Text>
    <Text style={styles.subtitle}>Dummy profile page</Text>
    
    <View style={styles.buttonContainer}>
    <Button 
      title="Create a Cake" 
      onPress={() => {router.navigate("/create")}} 
      color="#2196f3"
    />
    <Button 
      title="View Cart" 
      onPress={() => {router.navigate("/cart")}} 
      color="#4caf50"
    />
    </View>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
  backgroundColor: '#fff',
  },
  title: {
  fontSize: 32,
  fontWeight: 'bold',
  marginBottom: 10,
  color: '#333',
  },
  subtitle: {
  fontSize: 18,
  color: '#666',
  marginBottom: 40,
  },
  buttonContainer: {
  width: '100%',
  gap: 20,
  },
});