import { createContext, useEffect, useMemo, useState } from "react";

import { authService } from "../services/authService";
import { profileService } from "../services/profileService";

export const AuthContext = createContext(null);

const STORAGE_KEY = "job_portal_auth";

export function AuthProvider({ children }) {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedAuth = localStorage.getItem(STORAGE_KEY);

    if (!storedAuth) {
      setIsLoading(false);
      return;
    }

    try {
      const parsedAuth = JSON.parse(storedAuth);
      if (parsedAuth.token) {
        setToken(parsedAuth.token);
        setUser(parsedAuth.user || null);
      }
    } catch (_error) {
      localStorage.removeItem(STORAGE_KEY);
    }

    setIsLoading(false);
  }, []);

  const persistAuth = (nextToken, nextUser) => {
    setToken(nextToken);
    setUser(nextUser);

    if (!nextToken) {
      localStorage.removeItem(STORAGE_KEY);
      return;
    }

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        token: nextToken,
        user: nextUser,
      })
    );
  };

  const register = async (payload) => {
    const response = await authService.register(payload);
    const nextUser = response.user;

    persistAuth(response.token, nextUser);
    return response;
  };

  const login = async (payload) => {
    const response = await authService.login(payload);
    const nextUser = response.user;

    persistAuth(response.token, nextUser);
    return response;
  };

  const logout = () => {
    persistAuth("", null);
  };

  const refreshProfile = async () => {
    const response = await profileService.getProfile();
    persistAuth(token, response.user);
    return response.user;
  };

  const contextValue = useMemo(
    () => ({
      token,
      user,
      isLoading,
      isAuthenticated: Boolean(token),
      register,
      login,
      logout,
      setUser: (nextUser) => persistAuth(token, nextUser),
      refreshProfile,
    }),
    [isLoading, token, user]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
}
