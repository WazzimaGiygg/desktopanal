'use client';

import React, { createContext, useState, ReactNode, useCallback } from 'react';
import type { WindowInstance } from '@/types';

interface WindowContextType {
  windows: WindowInstance[];
  openWindow: (windowConfig: Omit<WindowInstance, 'zIndex' | 'position' | 'size'> & Partial<Pick<WindowInstance, 'size'>>) => void;
  closeWindow: (id: string) => void;
  bringToFront: (id: string) => void;
  updateWindowPosition: (id: string, position: { x: number; y: number }) => void;
}

export const WindowContext = createContext<WindowContextType | undefined>(undefined);

export const WindowProvider = ({ children }: { children: ReactNode }) => {
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const [nextZIndex, setNextZIndex] = useState(10);

  const bringToFront = useCallback((id: string) => {
    setWindows(prevWindows => {
      const windowToFront = prevWindows.find(w => w.id === id);
      if (!windowToFront || windowToFront.zIndex === nextZIndex - 1) {
        return prevWindows;
      }
      
      const newZIndex = nextZIndex;
      setNextZIndex(newZIndex + 1);

      return prevWindows.map(w => 
        w.id === id ? { ...w, zIndex: newZIndex } : w
      );
    });
  }, [nextZIndex]);

  const openWindow = useCallback((windowConfig: Omit<WindowInstance, 'zIndex' | 'position' | 'size'> & Partial<Pick<WindowInstance, 'size'>>) => {
    setWindows(prevWindows => {
      if (prevWindows.some(w => w.id === windowConfig.id)) {
        bringToFront(windowConfig.id);
        return prevWindows;
      }
      
      const newZIndex = nextZIndex;
      setNextZIndex(newZIndex + 1);

      const newWindow: WindowInstance = {
        ...windowConfig,
        position: { x: Math.random() * 200 + 50, y: Math.random() * 100 + 50 },
        size: windowConfig.size || { width: 700, height: 500 },
        zIndex: newZIndex,
      };
      return [...prevWindows, newWindow];
    });
  }, [nextZIndex, bringToFront]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prevWindows => prevWindows.filter(w => w.id !== id));
  }, []);

  const updateWindowPosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows(prevWindows => prevWindows.map(w => 
      w.id === id ? { ...w, position } : w
    ));
  }, []);

  return (
    <WindowContext.Provider value={{ windows, openWindow, closeWindow, bringToFront, updateWindowPosition }}>
      {children}
    </WindowContext.Provider>
  );
};
