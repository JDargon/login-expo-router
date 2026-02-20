import { Stack } from "expo-router";

import { AppContextProvider } from "../context/AppContextProvider";

export default function RootLayout() {
  return (
    <AppContextProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </AppContextProvider>
  );
}
