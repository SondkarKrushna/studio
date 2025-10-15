'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Emotion, EmotionRecord } from '@/lib/types';
import { getEmotionData } from '@/lib/emotion-utils';

const chartConfig = {
  happy: { label: 'Happy', color: 'hsl(var(--chart-1))' },
  sad: { label: 'Sad', color: 'hsl(var(--chart-2))' },
  confused: { label: 'Confused', color: 'hsl(var(--chart-3))' },
  angry: { label: 'Angry', color: 'hsl(var(--chart-4))' },
  neutral: { label: 'Neutral', color: 'hsl(var(--chart-5))' },
} satisfies ChartConfig;

type EmotionTrendChartProps = {
  data: EmotionRecord[];
};

export function EmotionTrendChart({ data }: EmotionTrendChartProps) {
  const emotionCounts = data.reduce((acc, record) => {
    acc[record.emotion] = (acc[record.emotion] || 0) + 1;
    return acc;
  }, {} as Record<Emotion, number>);

  const chartData = Object.entries(emotionCounts).map(([emotion, count]) => ({
    emotion: getEmotionData(emotion as Emotion).label,
    count,
    fill: `var(--color-${emotion})`,
  }));

  return (
    <div className="h-[300px] w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
            dataKey="emotion"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
            />
            <YAxis allowDecimals={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" radius={4} />
        </BarChart>
        </ChartContainer>
    </div>
  );
}
