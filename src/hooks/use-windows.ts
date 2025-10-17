'use client';

import { useContext } from 'react';
import { WindowContext } from '@/context/WindowContext';

export const useWindows = () => {
  const context = useContext(WindowContext);
  if (context === undefined) {
    throw new Error('useWindows must be used within a WindowProvider');
  }
  return context;
};
