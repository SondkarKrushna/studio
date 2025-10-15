import { type User as FirebaseUser } from 'firebase/auth';

export type User = Pick<FirebaseUser, 'uid' | 'displayName' | 'email' | 'photoURL'>;

export type Emotion = 'happy' | 'sad' | 'confused' | 'angry' | 'neutral';

export type EmotionRecord = {
  id: string;
  userId: string;
  input: string;
  emotion: Emotion;
  feedback: string;
  timestamp: number;
};
