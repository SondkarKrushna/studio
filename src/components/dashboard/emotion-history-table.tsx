import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { EmotionRecord } from '@/lib/types';
import { getEmotionData } from '@/lib/emotion-utils';
import { Badge } from '../ui/badge';
import { format } from 'date-fns';

type EmotionHistoryTableProps = {
  data: EmotionRecord[];
};

export function EmotionHistoryTable({ data }: EmotionHistoryTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Your Input</TableHead>
          <TableHead>Detected Emotion</TableHead>
          <TableHead>AI Feedback</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((record) => {
          const emotionData = getEmotionData(record.emotion);
          return (
            <TableRow key={record.id}>
              <TableCell className="whitespace-nowrap">
                {format(new Date(record.timestamp), 'MMM d, yyyy, h:mm a')}
              </TableCell>
              <TableCell className="font-medium italic">"{record.input}"</TableCell>
              <TableCell>
                <Badge variant="outline" className="text-sm">
                  <span className="mr-2">{emotionData.emoji}</span>
                  {emotionData.label}
                </Badge>
              </TableCell>
              <TableCell>{record.feedback}</TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
