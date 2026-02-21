import React, { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { Redirect, Link } from "expo-router";
import { useAppContext } from "../context/AppContextProvider";

export default function RegisterScreen() {
  const { user, ready, register } = useAppContext();

  const [nick, setNick] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  // Si register hace auto-login, cuando termine te mandará a home
  if (user) return <Redirect href="/" />;

  async function crearCuenta() {
    setMsg("");
    const res = await register(nick, pass);
    if (!res.ok) setMsg(res.error ?? "Error al registrar.");
  }

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "600" }}>Registro</Text>

      <TextInput
        placeholder="Nick"
        value={nick}
        onChangeText={setNick}
        autoCapitalize="none"
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8 }}
      />

      <TextInput
        placeholder="Contraseña"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
        autoCapitalize="none"
        style={{ borderWidth: 1, borderColor: "#ccc", padding: 10, borderRadius: 8 }}
      />

      {msg.length > 0 && <Text style={{ color: "crimson" }}>{msg}</Text>}

      <Pressable
        onPress={crearCuenta}
        style={{ backgroundColor: "#111", padding: 12, borderRadius: 10, alignItems: "center" }}
      >
        <Text style={{ color: "white", fontWeight: "600" }}>Crear cuenta</Text>
      </Pressable>

      <View style={{ marginTop: 10 }}>
        <Text style={{ color: "#666" }}>
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" style={{ color: "#111", fontWeight: "700" }}>
            Entrar
          </Link>
        </Text>
      </View>
    </View>
  );
}