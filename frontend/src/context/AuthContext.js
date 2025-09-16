import React, { createContext, useState, useEffect } from 'react';
import { getToken } from '../utils/auth';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isAuth, setIsAuth] = useState(!!getToken());

  useEffect(() => {
    setIsAuth(!!getToken());
  }, []);

  return (
    <AuthContext.Provider value={{ isAuth, setIsAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
