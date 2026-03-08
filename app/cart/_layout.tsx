import { Stack } from "expo-router";
import { StrictMode } from "react";

export default function CartLayout() {
  return (
    <StrictMode>
      <Stack screenOptions={{ headerShown: false }} />
    </StrictMode>
  );
}
