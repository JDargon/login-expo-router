import React from "react";
import { View, Text, Pressable } from "react-native";
import { Redirect } from "expo-router";
import { useAppContext } from "../context/AppContextProvider";

export default function HomeScreen() {
  const { user, users, ready, logout } = useAppContext();

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  // Si no hay sesión → login
  if (!user) return <Redirect href="/login" />;

  return (
    <View style={{ flex: 1, padding: 20, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "600" }}>Bienvenido, {user.nick}</Text>

      <Pressable
        onPress={logout}
        style={{ backgroundColor: "#111", padding: 12, borderRadius: 10, alignItems: "center", width: 140 }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>Logout</Text>
      </Pressable>

      <View style={{ marginTop: 20, gap: 6 }}>
        <Text style={{ fontWeight: "700" }}>Usuarios registrados:</Text>
        {users.length === 0 ? (
          <Text style={{ color: "#666" }}>Aún no hay usuarios.</Text>
        ) : (
          users.map((u) => (
            <Text key={u.nick} style={{ color: "#333" }}>
              • {u.nick}
            </Text>
          ))
        )}
      </View>
    </View>
  );
}