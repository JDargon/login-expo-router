import { View, Text, Pressable } from "react-native";
import { Redirect } from "expo-router";
import { useAppContext } from "../context/AppContextProvider";

export default function HomeScreen() {
  const { user, logout } = useAppContext();

  // Si no hay usuario → manda a login (sin usar router)
  if (!user) return <Redirect href="/login" />;

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 15 }}>
      <Text style={{ fontSize: 22 }}>Bienvenido {user}</Text>

      <Pressable
        onPress={logout}
        style={{
          borderWidth: 1,
          borderRadius: 8,
          padding: 12,
          alignItems: "center",
        }}
      >
        <Text>Logout</Text>
      </Pressable>
    </View>
  );
}
