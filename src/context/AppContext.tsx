import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

interface AppContextType {
  favorites: string[]; // tool IDs
  toggleFavorite: (toolId: string) => void;
  isFavorite: (toolId: string) => boolean;
  history: { toolId: string; timestamp: number }[];
  addToHistory: (toolId: string) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { userProfile, updateFavorites } = useAuth();

  // Local fallback favorites for guests
  const [guestFavorites, setGuestFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('toolora_guest_favorites');
      return saved ? JSON.parse(saved) : ['background-remover', 'image-compressor', 'merge-pdf'];
    } catch {
      return ['background-remover', 'image-compressor'];
    }
  });

  const favorites = userProfile ? (userProfile.favorites || []) : guestFavorites;

  const toggleFavorite = (toolId: string) => {
    if (userProfile) {
      const current = userProfile.favorites || [];
      const updated = current.includes(toolId) 
        ? current.filter(id => id !== toolId) 
        : [...current, toolId];
      updateFavorites(updated);
    } else {
      setGuestFavorites(prev => {
        const updated = prev.includes(toolId) ? prev.filter(id => id !== toolId) : [...prev, toolId];
        try {
          localStorage.setItem('toolora_guest_favorites', JSON.stringify(updated));
        } catch (e) {
          console.error(e);
        }
        return updated;
      });
    }
  };

  const isFavorite = (toolId: string) => favorites.includes(toolId);

  // History state
  const [history, setHistory] = useState<{ toolId: string; timestamp: number }[]>(() => {
    try {
      const saved = localStorage.getItem('toolora_history');
      return saved ? JSON.parse(saved) : [
        { toolId: 'background-remover', timestamp: Date.now() - 3600000 },
        { toolId: 'image-compressor', timestamp: Date.now() - 7200000 },
      ];
    } catch {
      return [];
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('toolora_history', JSON.stringify(history));
    } catch (e) {
      console.error(e);
    }
  }, [history]);

  const addToHistory = (toolId: string) => {
    setHistory(prev => {
      const filtered = prev.filter(h => h.toolId !== toolId);
      return [{ toolId, timestamp: Date.now() }, ...filtered].slice(0, 20);
    });
  };

  return (
    <AppContext.Provider value={{
      favorites,
      toggleFavorite,
      isFavorite,
      history,
      addToHistory,
      searchOpen,
      setSearchOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
