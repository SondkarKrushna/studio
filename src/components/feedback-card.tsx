import { getEmotionData } from '@/lib/emotion-utils';
import { EmotionRecord } from '@/lib/types';
import { formatRelative } from 'date-fns';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Lightbulb, MessageSquareQuote } from 'lucide-react';

type FeedbackCardProps = {
  record: EmotionRecord;
};

export function FeedbackCard({ record }: FeedbackCardProps) {
  const emotionData = getEmotionData(record.emotion);
  const relativeTime = formatRelative(new Date(record.timestamp), new Date());

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-start gap-4 space-y-0 bg-muted/30 p-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full border bg-background text-3xl">
          {emotionData.emoji}
        </div>
        <div>
          <h3 className="font-headline text-xl font-semibold">{emotionData.label} Detected</h3>
          <p className="text-sm text-muted-foreground">
            Based on your input: <em className="font-medium">"{record.input}"</em>
          </p>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
            <Lightbulb className="h-6 w-6 shrink-0 text-accent" />
            <div>
                <h4 className="font-semibold text-primary">Adaptive Feedback</h4>
                <p className="mt-1 text-lg leading-relaxed">{record.feedback}</p>
            </div>
        </div>
      </CardContent>
      <CardFooter className="bg-muted/30 p-4 text-xs text-muted-foreground">
        <p>Feedback generated {relativeTime}</p>
      </CardFooter>
    </Card>
  );
}
