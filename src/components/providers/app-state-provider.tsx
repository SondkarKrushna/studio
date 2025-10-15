'use client';

import { EmotionRecord } from '@/lib/types';
import { createContext, useState, ReactNode } from 'react';
import { MOCK_EMOTION_HISTORY } from '@/lib/mock-data';

interface AppStateContextType {
  emotionHistory: EmotionRecord[];
  addEmotionRecord: (record: EmotionRecord) => void;
}

export const AppStateContext = createContext<AppStateContextType | undefined>(
  undefined
);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [emotionHistory, setEmotionHistory] = useState<EmotionRecord[]>(MOCK_EMOTION_HISTORY);

  const addEmotionRecord = (record: EmotionRecord) => {
    setEmotionHistory((prevHistory) => [record, ...prevHistory]);
  };

  const value = { emotionHistory, addEmotionRecord };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
}
