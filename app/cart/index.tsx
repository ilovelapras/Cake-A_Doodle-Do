import { router } from "expo-router";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from "react-native";
import { useCart } from "@/contexts/CartContext";
import { Cake } from "@/models/Cake";

export default function Index() {
  const { cakes, removeCake, loading } = useCart();

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196f3" />
        <Text>Loading cart...</Text>
      </View>
    );
  }

  const renderCake = ({ item }: { item: Cake }) => (
    <View style={styles.cakeCard}>
      <Text style={styles.cakeName}>{item.size} Cake</Text>
      <Text>Total Price: ${item.totalPrice}</Text>
      {item.decorations.length > 0 ? (
        <>
          <Text style={styles.decorationsTitle}>Decorations:</Text>
          {item.decorations.map((decoration) => (
            <Text key={decoration.id} style={styles.decorationItem}>
              • {decoration.name} (${decoration.price})
            </Text>
          ))}
        </>
      ) : (
        <Text>No decorations added</Text>
      )}
      <Button title="Remove" onPress={() => removeCake(item.id)} color="#ff6b6b" />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Cart</Text>
      {cakes.length === 0 ? (
        <Text style={styles.emptyCart}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={cakes}
            renderItem={renderCake}
            keyExtractor={(item) => item.id}
            style={styles.cakeList}
          />
          <View style={styles.checkoutSection}>
            <Text style={styles.totalText}>
              Total: ${cakes.reduce((sum, cake) => sum + cake.totalPrice, 0)}
            </Text>
            <Button 
              title="Proceed to Checkout" 
              onPress={() => router.navigate("/cart/checkout")} 
            />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  emptyCart: {
    textAlign: 'center',
    fontSize: 18,
    color: '#666',
    marginTop: 50,
  },
  cakeList: {
    flex: 1,
  },
  cakeCard: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 15,
    marginVertical: 10,
    backgroundColor: '#f9f9f9',
  },
  cakeName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  decorationsTitle: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  decorationItem: {
    marginLeft: 10,
  },
  checkoutSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  totalText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});