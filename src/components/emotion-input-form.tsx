'use client';

import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useState, useActionState } from 'react';
import { submitEmotion, EmotionFormState } from '@/app/actions';
import { useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { useAppState } from '@/hooks/use-app-state';
import { Input } from './ui/input';
import { Button } from './ui/button';
import Spinner from './ui/spinner';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { doc } from 'firebase/firestore';
import { EmotionRecord } from '@/lib/types';

const initialState: EmotionFormState = {
  success: false,
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto">
      {pending ? <Spinner /> : <Send />}
      <span>Send Feedback</span>
    </Button>
  );
}

const emojiSuggestions = ['😊', '🤔', '🎉', '😥', '🔥'];

export function EmotionInputForm() {
  const [state, formAction] = useActionState(submitEmotion, initialState);
  const { user } = useUser();
  const firestore = useFirestore();
  const { addEmotionRecord } = useAppState();
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    if (state.success && state.newRecord && user && firestore) {
      const recordId = new Date().toISOString();
      const newRecord: EmotionRecord = {
        ...state.newRecord,
        id: recordId,
        timestamp: Date.now(),
      };
      
      const docRef = doc(firestore, 'users', user.uid, 'emotionEntries', recordId);
      setDocumentNonBlocking(docRef, newRecord, { merge: true });

      addEmotionRecord(newRecord);
      
      formRef.current?.reset();
      setInputValue('');
      toast({
        title: 'Feedback Received!',
        description: 'Check out your new feedback below.',
      });
    } else if (!state.success && state.message) {
      toast({
        variant: 'destructive',
        title: 'Oops!',
        description: state.message,
      });
    }
  }, [state, addEmotionRecord, toast, user, firestore]);

  const handleEmojiClick = (emoji: string) => {
    setInputValue((prev) => (prev ? `${prev} ${emoji}` : emoji));
    formRef.current?.querySelector('input')?.focus();
  };

  return (
    <Card>
      <CardContent className="p-6">
        <form ref={formRef} action={formAction} className="space-y-4">
          <input type="hidden" name="userId" value={user?.uid} />
          <div className="flex flex-col gap-4 md:flex-row">
            <Input
              name="input"
              type="text"
              placeholder="Feeling excited about my project!"
              className="flex-grow text-base"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              required
            />
            <SubmitButton />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Or try an emoji:</span>
            <div className="flex gap-1">
              {emojiSuggestions.map((emoji) => (
                <Button
                  key={emoji}
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-9 w-9 rounded-full text-lg"
                  onClick={() => handleEmojiClick(emoji)}
                >
                  {emoji}
                </Button>
              ))}
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
