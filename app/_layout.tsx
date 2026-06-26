import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* Registers the tab group folder as the main entry point */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* Registers the dynamic details stack screen */}
      <Stack.Screen 
        name="productDetails" 
        options={{ 
          title: "Account Details",
          headerStyle: { backgroundColor: '#0051a2' },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: 'bold' },
        }} 
      />
    </Stack>
  );
}