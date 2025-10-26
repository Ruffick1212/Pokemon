import React from 'react';
import { useAppSelector } from '@redux';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const theme = useAppSelector((state) => state.theme.theme);

  React.useEffect(() => {
    const root = window.document.documentElement;
    const validTheme = theme === 'dark' || theme === 'light' ? theme : 'dark';
    
    root.classList.remove('dark', 'light');
    root.classList.add(validTheme);
  }, [theme]);

  return <>{children}</>;
};
