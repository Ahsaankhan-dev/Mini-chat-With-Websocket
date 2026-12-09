"use client";

import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { clearAccessToken, getAccessToken, saveAccessToken } from "@/lib/storage";
import {
  getAuthError,
  getCurrentUser,
  loginRequest,
  logoutRequest,
  registerRequest,
} from "../services/authApi";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const restoreSession = async () => {
      if (!getAccessToken()) {
        setLoading(false);
        return;
      }

      try {
        const currentUser = await getCurrentUser();
        if (active) setUser(currentUser);
      } catch (error) {
        clearAccessToken();
        if (active) toast.error(getAuthError(error, "Your session expired. Please sign in again."));
      } finally {
        if (active) setLoading(false);
      }
    };

    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const establishSession = useCallback((session) => {
    if (!session?.user || !session.accessToken) {
      throw new Error("The server returned an incomplete authentication response.");
    }
    if (!saveAccessToken(session.accessToken)) {
      throw new Error("Your browser couldn't save this session. Check session storage settings.");
    }
    setUser(session.user);
  }, []);

  const login = useCallback(async (credentials) => {
    const session = await loginRequest(credentials);
    establishSession(session);
  }, [establishSession]);

  const register = useCallback(async (details) => {
    const session = await registerRequest(details);
    establishSession(session);
  }, [establishSession]);

  const logout = useCallback(async () => {
    let serverLogoutSucceeded = true;
    try {
      if (getAccessToken()) await logoutRequest();
    } catch (error) {
      serverLogoutSucceeded = false;
      toast.error(getAuthError(error, "Could not end the server session."));
    } finally {
      clearAccessToken();
      setUser(null);
      if (serverLogoutSucceeded) toast.success("You’re logged out.");
    }
  }, []);

  const username = user?.name || null;

  const value = useMemo(
    () => ({ user, username, loading, login, register, logout }),
    [user, username, loading, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
