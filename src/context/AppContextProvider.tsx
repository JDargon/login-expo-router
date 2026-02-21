import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export type User = {
  nick: string;
  pass: string;
};

type Result = { ok: boolean; error?: string };

type AppContextType = {
  user: User | null;
  users: User[];
  ready: boolean;

  login: (nick: string, pass: string) => Promise<Result>;
  register: (nick: string, pass: string) => Promise<Result>;
  logout: () => Promise<void>;
};

const AppContext = createContext<AppContextType>({} as AppContextType);

const KEY_USERS = "auth.users";
const KEY_SESSION = "auth.session";

function normNick(nick: string) {
  return nick.trim().toLowerCase();
}

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);

  // Carga inicial
  useEffect(() => {
    (async () => {
      try {
        const rawUsers = await AsyncStorage.getItem(KEY_USERS);
        if (rawUsers) {
          const parsed = JSON.parse(rawUsers) as unknown;
          if (Array.isArray(parsed)) setUsers(parsed as User[]);
        }

        const rawSession = await AsyncStorage.getItem(KEY_SESSION);
        if (rawSession) {
          const parsed = JSON.parse(rawSession) as unknown;
          if (
            parsed &&
            typeof (parsed as any).nick === "string" &&
            typeof (parsed as any).pass === "string"
          ) {
            setUser(parsed as User);
          }
        }
      } catch {
        // Ignorar datos corruptos
      } finally {
        setReady(true);
      }
    })();
  }, []);

  // Persistir users
  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(KEY_USERS, JSON.stringify(users)).catch(() => {});
  }, [users, ready]);

  // Persistir sesión
  useEffect(() => {
    if (!ready) return;
    if (user) {
      AsyncStorage.setItem(KEY_SESSION, JSON.stringify(user)).catch(() => {});
    } else {
      AsyncStorage.removeItem(KEY_SESSION).catch(() => {});
    }
  }, [user, ready]);

  async function register(nick: string, pass: string): Promise<Result> {
    const limpioNick = normNick(nick);
    const limpioPass = pass.trim();

    if (limpioNick.length === 0 || limpioPass.length === 0) {
      return { ok: false, error: "Nick y contraseña son obligatorios." };
    }

    const existe = users.some((u) => normNick(u.nick) === limpioNick);
    if (existe) {
      return { ok: false, error: "Ese nick ya existe." };
    }

    const nuevo: User = { nick: limpioNick, pass: limpioPass };
    setUsers((prev) => [...prev, nuevo]);

    // Decide: al registrarse, iniciar sesión automáticamente (sí)
    setUser(nuevo);

    return { ok: true };
  }

  async function login(nick: string, pass: string): Promise<Result> {
    const limpioNick = normNick(nick);
    const limpioPass = pass.trim();

    if (limpioNick.length === 0 || limpioPass.length === 0) {
      return { ok: false, error: "Nick y contraseña son obligatorios." };
    }

    const encontrado = users.find((u) => normNick(u.nick) === limpioNick);
    if (!encontrado) {
      return { ok: false, error: "Usuario no registrado." };
    }

    if (encontrado.pass !== limpioPass) {
      return { ok: false, error: "Contraseña incorrecta." };
    }

    setUser(encontrado);
    return { ok: true };
  }

  async function logout() {
    setUser(null);
  }

  return (
    <AppContext.Provider value={{ user, users, ready, login, register, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}