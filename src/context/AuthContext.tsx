'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { MOCK_USERS } from '@/lib/constants';

interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  bio: string;
  points: number;
  level: string;
  badges: string[];
  readingStreak: number;
  totalReadingTime: number;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => void;
  updatePoints: (points: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for stored user session
    const stored = localStorage.getItem('lumina-user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate authentication
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // For demo, use mock user
    const mockUser = MOCK_USERS[0];
    setUser(mockUser);
    localStorage.setItem('lumina-user', JSON.stringify(mockUser));
    setIsLoading(false);
  };

  const signUp = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    // Simulate registration
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    const newUser: User = {
      uid: 'user-' + Date.now(),
      email,
      displayName: name,
      photoURL: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=4F46E5&color=fff`,
      bio: '',
      points: 0,
      level: 'Reader',
      badges: [],
      readingStreak: 0,
      totalReadingTime: 0,
    };
    
    setUser(newUser);
    localStorage.setItem('lumina-user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const signOut = () => {
    setUser(null);
    localStorage.removeItem('lumina-user');
  };

  const updatePoints = (points: number) => {
    if (user) {
      const updatedUser = { ...user, points: user.points + points };
      setUser(updatedUser);
      localStorage.setItem('lumina-user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, signIn, signUp, signOut, updatePoints }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}