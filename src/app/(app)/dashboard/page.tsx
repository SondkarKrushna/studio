'use client';

import { EmotionHistoryTable } from '@/components/dashboard/emotion-history-table';
import { EmotionTrendChart } from '@/components/dashboard/emotion-trend-chart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Spinner from '@/components/ui/spinner';
import { useAppState } from '@/hooks/use-app-state';
import { Lightbulb } from 'lucide-react';

export default function DashboardPage() {
  const { emotionHistory, isLoading } = useAppState();

  return (
    <div className="flex-1 space-y-8 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Your Emotional Journey
        </h1>
      </div>

      {isLoading ? (
        <div className="flex justify-center p-12">
            <Spinner size="lg" />
        </div>
      ) : emotionHistory.length === 0 ? (
        <Card className="flex flex-col items-center justify-center p-12 text-center">
            <Lightbulb className="mb-4 h-16 w-16 text-accent" />
            <CardHeader>
                <CardTitle className="font-headline text-2xl">No history yet!</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Go to the home page and share how you're feeling to start building your emotional journal.
                </p>
            </CardContent>
        </Card>
      ) : (
        <>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Emotion Trends</CardTitle>
                </CardHeader>
                <CardContent>
                    <EmotionTrendChart data={emotionHistory} />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Full History</CardTitle>
                </CardHeader>
                <CardContent>
                    <EmotionHistoryTable data={emotionHistory} />
                </CardContent>
            </Card>
        </>
      )}
    </div>
  );
}
