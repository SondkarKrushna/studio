import { Emotion } from "./types";

type EmotionData = {
  label: string;
  emoji: string;
  color: string;
};

const emotionMap: Record<Emotion, EmotionData> = {
  happy: { label: 'Happy', emoji: '😊', color: 'hsl(var(--chart-1))' },
  sad: { label: 'Sad', emoji: '😞', color: 'hsl(var(--chart-2))' },
  confused: { label: 'Confused', emoji: '😕', color: 'hsl(var(--chart-3))' },
  angry: { label: 'Angry', emoji: '😡', color: 'hsl(var(--chart-4))' },
  neutral: { label: 'Neutral', emoji: '😐', color: 'hsl(var(--chart-5))' },
};

export const getEmotionData = (emotion: Emotion): EmotionData => {
  return emotionMap[emotion] || emotionMap.neutral;
};
