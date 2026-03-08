import CustomAlert from "@/components/CustomAlert";
import { useCart } from "@/contexts/CartContext";
import { Cake } from "@/models/Cake";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from "react-native";

export default function Checkout() {
  const { cakes, clearCart, loading } = useCart();
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [alertActions, setAlertActions] = useState<
    Array<{ text: string; onPress: () => void; style?: "default" | "cancel" }>
  >([]);

  const showAlert = (
    title: string,
    message: string,
    actions: Array<{ text: string; onPress: () => void; style?: "default" | "cancel" }>
  ) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertActions(actions);
    setAlertVisible(true);
  };

  const completeOrder = () => {
    showAlert("Order Placed!", "Thank you for your order.", [
      {
        text: "OK",
        onPress: () => {
          clearCart();
          router.navigate("/");
        },
      },
    ]);
  };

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
    </View>
  );

  const subtotal = cakes.reduce((sum, cake) => sum + cake.totalPrice, 0);
  const tax = subtotal * 0.08;
  const finalTotal = subtotal + tax;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2196f3" />
        <Text>Loading checkout...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <Text style={styles.sectionTitle}>Order Summary</Text>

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

          <View style={styles.orderSummary}>
            <Text style={styles.totalText}>Subtotal: ${subtotal}</Text>
            <Text style={styles.taxText}>Tax: ${tax.toFixed(2)}</Text>
            <Text style={styles.finalTotalText}>
              Final Total: ${finalTotal.toFixed(2)}
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <Button title="Complete Order" onPress={completeOrder} />
          </View>
        </>
      )}

      <CustomAlert
        visible={alertVisible}
        title={alertTitle}
        message={alertMessage}
        actions={alertActions}
        onClose={() => setAlertVisible(false)}
      />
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
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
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
  orderSummary: {
    padding: 20,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#eee",
    marginVertical: 20,
  },
  totalText: { fontSize: 18 },
  taxText: { fontSize: 16, color: "#666" },
  finalTotalText: { fontSize: 20, fontWeight: "bold", marginTop: 10 },
  buttonContainer: { marginVertical: 20 },
})
