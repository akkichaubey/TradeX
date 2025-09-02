'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { angelAPI } from '@/lib/angel-api';

interface AuthContextType {
  isAuthenticated: boolean;
  clientId: string | null;
  login: (clientId: string, password: string, apiKey: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [clientId, setClientId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in (from localStorage)
    const savedClientId = localStorage.getItem('angel_clientId');
    const savedToken = localStorage.getItem('angel_token');
    
    if (savedClientId && savedToken) {
      setClientId(savedClientId);
      setIsAuthenticated(true);
      angelAPI.logout(); // Clear any previous session
    }
    setIsLoading(false);
  }, []);

  const login = async (clientId: string, password: string, apiKey: string): Promise<boolean> => {
    setIsLoading(true);
    try {
      const success = await angelAPI.login(clientId, password, apiKey);
      
      if (success) {
        setIsAuthenticated(true);
        setClientId(clientId);
        
        // Save to localStorage
        localStorage.setItem('angel_clientId', clientId);
        localStorage.setItem('angel_token', angelAPI.getSessionToken() || '');
        
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setClientId(null);
    angelAPI.logout();
    localStorage.removeItem('angel_clientId');
    localStorage.removeItem('angel_token');
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, clientId, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};