import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Role, ROLES } from '@/data/mockData';

interface AuthContextType {
  role: Role | null;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role | null>(() => {
    const saved = localStorage.getItem('shreya_role');
    return saved ? (saved as Role) : null;
  });

  useEffect(() => {
    if (role) {
      localStorage.setItem('shreya_role', role);
    } else {
      localStorage.removeItem('shreya_role');
    }
  }, [role]);

  const login = (selectedRole: Role) => {
    setRole(selectedRole);
  };

  const logout = () => {
    setRole(null);
  };

  const switchRole = (newRole: Role) => {
    setRole(newRole);
  };

  return (
    <AuthContext.Provider value={{ role, isAuthenticated: !!role, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
