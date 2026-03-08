import { Stack } from "expo-router";
import { StrictMode } from "react";

export default function CreateLayout() {
    return <>
    <StrictMode>
        <Stack screenOptions={{ headerShown: false }} />
    </StrictMode>
    </>
}
