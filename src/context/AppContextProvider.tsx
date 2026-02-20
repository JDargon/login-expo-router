import React, { createContext, useContext, useState } from "react";

type AppContextType = {
  user: string | null;
  login: (nick: string) => void;
  logout: () => void;
};

const AppContext = createContext<AppContextType>({} as AppContextType);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<string | null>(null);

  function login(nick: string) {
    const limpio = nick.trim();
    if (limpio.length === 0) return;
    setUser(limpio);
  }

  function logout() {
    setUser(null);
  }

  return (
    <AppContext.Provider value={{ user, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  return useContext(AppContext);
}
