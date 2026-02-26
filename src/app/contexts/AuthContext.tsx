import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type VerificationStatus = 'unverified' | 'pending' | 'verified' | 'rejected';

export interface VerificationDocuments {
  idCardFront?: string;
  idCardBack?: string;
  driverLicenseFront?: string;
  driverLicenseBack?: string;
  facialVerification?: string;
  uploadedAt?: string;
  rejectionReason?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'user' | 'admin';
  profilePhoto?: string;
  verificationStatus?: VerificationStatus;
  verificationDocuments?: VerificationDocuments;
  verifiedBy?: string;
  verifiedAt?: string;
  accountBalance?: number; // Contul de credit pentru diferențe de preț
}

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Încarcă utilizatorul din localStorage la inițializare
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData: User) => {
    setUser(userData);
    // În viitor: salvare în localStorage sau Supabase
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const isAuthenticated = user !== null;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  // Temporar: returnează un obiect default dacă context-ul lipsește
  if (!context) {
    console.error('useAuth must be used within AuthProvider');
    return {
      user: null,
      login: () => {},
      logout: () => {},
      isAuthenticated: false,
      updateUser: () => {}
    };
  }
  return context;
}