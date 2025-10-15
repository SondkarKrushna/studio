'use client';

import { useContext } from 'react';
import { AppStateContext } from '@/components/providers/app-state-provider';

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (context === undefined) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
