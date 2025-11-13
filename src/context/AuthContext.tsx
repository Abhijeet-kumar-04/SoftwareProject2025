import React, { createContext, useContext, useEffect, useState } from "react";
import * as authClient from "../services/auth.client";

const AuthContext = createContext(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const resp = await authClient.me();
        console.log("ME response:", resp);
        setUser(resp.user);
      } catch (err) {
        console.log("me() error", err);
        setUser(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (creds: any) => {
    const resp = await authClient.login(creds);
    setUser(resp.user);
    return resp;
  };

  const signup = async (creds: any) => {
    const resp = await authClient.signup(creds);
    setUser(resp.user);
    return resp;
  };

  const doLogout = async () => {
    await authClient.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout: doLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);