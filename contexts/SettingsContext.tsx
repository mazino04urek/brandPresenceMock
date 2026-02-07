'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface SettingsContextType {
  email: string;
  setEmail: (email: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [email, setEmailState] = useState<string>('');

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('brandpresence_email');
    if (saved) {
      setEmailState(saved);
    }
  }, []);

  const setEmail = (newEmail: string) => {
    setEmailState(newEmail);
    localStorage.setItem('brandpresence_email', newEmail);
  };

  return (
    <SettingsContext.Provider value={{ email, setEmail }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
