import { useState, useCallback } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);
  const login = useCallback(async ({ email, password }) => {
    await new Promise((r) => setTimeout(r, 1200)); 
    const name = email.split("@")[0];
    const userData = { name, email, avatar: name[0].toUpperCase() };
    setUser(userData);
    return userData;
  }, []);
  const signup = useCallback(async ({ name, email, password }) => {
    await new Promise((r) => setTimeout(r, 1400)); 
    const userData = { name: name || email.split("@")[0], email, avatar: (name || email)[0].toUpperCase() };
    setUser(userData);
    return userData;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  return { user, login, signup, logout };
}