'use client';

import { EmotionRecord } from '@/lib/types';
import { createContext, useState, ReactNode, useEffect } from 'react';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';


interface AppStateContextType {
  emotionHistory: EmotionRecord[];
  addEmotionRecord: (record: EmotionRecord) => void;
  isLoading: boolean;
}

export const AppStateContext = createContext<AppStateContextType | undefined>(
  undefined
);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [localHistory, setLocalHistory] = useState<EmotionRecord[]>([]);
  const { user } = useUser();
  const firestore = useFirestore();

  const emotionEntriesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
        collection(firestore, 'users', user.uid, 'emotionEntries'),
        orderBy('timestamp', 'desc')
    );
  }, [user, firestore]);

  const { data: firestoreHistory, isLoading } = useCollection<EmotionRecord>(emotionEntriesQuery);

  const addEmotionRecord = (record: EmotionRecord) => {
    setLocalHistory((prevHistory) => [record, ...prevHistory]);
  };

  const emotionHistory = (firestoreHistory ?? []).concat(
    localHistory.filter(
      (local) => !firestoreHistory?.some((remote) => remote.id === local.id)
    )
  ).sort((a, b) => b.timestamp - a.timestamp);


  const value = { emotionHistory, addEmotionRecord, isLoading };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppState-context.Provider>
  );
}
