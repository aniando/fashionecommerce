import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { SiteSettings } from '../types';
import { INITIAL_SETTINGS } from '../constants';

interface SettingsContextType {
  settings: SiteSettings;
  updateSettings: (newSettings: Partial<SiteSettings>) => void;
}

// NOTE TO DEVELOPER:
// This context uses localStorage for persistence. In a full-stack application,
// this would be replaced with API calls to a backend (like Supabase) to fetch
// and update site settings from a database.

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    try {
        const stored = localStorage.getItem('siteSettings');
        return stored ? JSON.parse(stored) : INITIAL_SETTINGS;
    } catch (error) {
        return INITIAL_SETTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem('siteSettings', JSON.stringify(settings));
  }, [settings]);


  const updateSettings = (newSettings: Partial<SiteSettings>) => {
    setSettings(prevSettings => ({ ...prevSettings, ...newSettings }));
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};
