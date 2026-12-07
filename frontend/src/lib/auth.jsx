'use client';
// Kontekst logowania – trzyma zalogowanego użytkownika dla całej aplikacji.
import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, tokenStore, setUnauthorizedHandler } from './api.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Na starcie zawsze "ładowanie" – tak samo na serwerze i w przeglądarce (token jest tylko w przeglądarce)
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null); // np. serwer nie odpowiada

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  const loadUser = useCallback(() => {
    if (!tokenStore.get()) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setAuthError(null);
    api
      .get('/auth/me')
      .then(setUser)
      .catch((e) => {
        // Wylogowujemy tylko przy nieważnym tokenie (401). Przy awarii serwera
        // pokazujemy komunikat – użytkownik nie traci sesji przez chwilowy brak sieci.
        if (e.status === 401) logout();
        else setAuthError(e.message);
      })
      .finally(() => setLoading(false));
  }, [logout]);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    loadUser();
  }, [logout, loadUser]);

  const handleAuth = ({ token, user }) => {
    tokenStore.set(token);
    setUser(user);
  };

  const login = async (email, password) => handleAuth(await api.post('/auth/login', { email, password }));
  const register = async (data) => handleAuth(await api.post('/auth/register', data));

  return (
    <AuthContext.Provider value={{ user, loading, authError, retry: loadUser, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
