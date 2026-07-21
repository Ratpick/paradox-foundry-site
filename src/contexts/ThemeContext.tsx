import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type Theme = 'dark' | 'light';
type Texture = 'full' | 'reduced';

interface ThemeContextType {
  theme: Theme;
  texture: Texture;
  toggleTheme: () => void;
  toggleTexture: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);
const STORAGE_KEY = 'paradox-foundry-theme';
const TEXTURE_STORAGE_KEY = 'paradox-foundry-texture';

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('dark');
  const [texture, setTexture] = useState<Texture>('full');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
      }
      const savedTexture = window.localStorage.getItem(TEXTURE_STORAGE_KEY);
      if (savedTexture === 'full' || savedTexture === 'reduced') setTexture(savedTexture);
    } catch (_) {
      // Keep the dark default when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (_) {
      // Storage persistence is progressive enhancement.
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.texture = texture;
    try {
      window.localStorage.setItem(TEXTURE_STORAGE_KEY, texture);
    } catch (_) {
      // Storage persistence is progressive enhancement.
    }
  }, [texture]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  const toggleTexture = () => setTexture((current) => (current === 'full' ? 'reduced' : 'full'));

  return (
    <ThemeContext.Provider value={{ theme, texture, toggleTheme, toggleTexture }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
