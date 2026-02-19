import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Redirect } from "expo-router";
import { AppContextProvider, useAppContext } from "../context/AppContextProvider";

export default function LoginScreen() {
  const [nick, setNick] = useState("");
  const { user, login } = useAppContext();

  // Si ya hay usuario → manda a home
  if (user) return <Redirect href="/" />;

  function entrar() {
    login(nick);
  }

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 15 }}>
      <Text style={{ fontSize: 22, fontWeight: "600" }}>Login</Text>

      <TextInput
        placeholder="Tu nick"
        value={nick}
        onChangeText={setNick}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12 }}
      />

      <Pressable
        onPress={entrar}
        style={{ borderWidth: 1, borderRadius: 8, padding: 12, alignItems: "center" }}
      >
        <Text>Entrar</Text>
      </Pressable>
    </View>
  );
}
