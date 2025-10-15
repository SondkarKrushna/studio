'use client';

import { EmotionInputForm } from '@/components/emotion-input-form';
import { FeedbackCard } from '@/components/feedback-card';
import { useAppState } from '@/hooks/use-app-state';
import { useAuth } from '@/hooks/use-auth';

export default function HomePage() {
  const { user } = useAuth();
  const { emotionHistory } = useAppState();

  const latestRecord = emotionHistory.length > 0 ? emotionHistory[0] : null;

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl space-y-8">
        <div className="text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            How are you feeling today, {user?.displayName?.split(' ')[0] || 'friend'}?
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Share an emoji or a few words. We're here to help you learn and grow.
          </p>
        </div>

        <EmotionInputForm />

        {latestRecord && (
          <div className="animate-in fade-in-50 slide-in-from-bottom-5 duration-500">
            <h2 className="mb-4 text-center font-headline text-2xl">Your Latest Feedback</h2>
            <FeedbackCard record={latestRecord} />
          </div>
        )}
      </div>
    </div>
  );
}
