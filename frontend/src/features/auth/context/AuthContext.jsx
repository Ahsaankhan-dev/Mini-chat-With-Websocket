"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import {
  clearStoredUser,
  getStoredUser,
  saveStoredUser,
} from "@/lib/storage";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [username, setUsername] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUsername(getStoredUser());
    setLoading(false);
  }, []);

  const login = useCallback((name) => {
    const normalized = name.trim();
    if (!normalized || !saveStoredUser(normalized)) return false;
    setUsername(normalized);
    return true;
  }, []);

  const logout = useCallback(() => {
    clearStoredUser();
    setUsername(null);
  }, []);

  const value = useMemo(
    () => ({ username, loading, login, logout }),
    [username, loading, login, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
