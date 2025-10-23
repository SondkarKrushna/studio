'use client';

import { useActionState, useEffect, useRef, useState, useTransition } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { EmotionRecord } from '@/lib/types';
import { EmotionFormState, submitEmotion } from '@/app/actions';
import { Input } from './ui/input';
import { Send, Camera, RefreshCcw } from 'lucide-react';
import Spinner from './ui/spinner';
import { useToast } from '@/hooks/use-toast';
import { useUser, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { useAppState } from '@/hooks/use-app-state';
import { doc } from 'firebase/firestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState: EmotionFormState = {
  success: false,
  message: '',
};

function SubmitButton() {
  const { pending } = useActionState(async () => {}, null) || { pending: false };


  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto">
      {pending ? <Spinner /> : <Send />}
      <span>Send Feedback</span>
    </Button>
  );
}

const emojiSuggestions = ['😊', '🤔', '🎉', '😥', '🔥'];

function TextEmotionForm({ onFormSubmit }: { onFormSubmit: (state: EmotionFormState) => void }) {
  const { user } = useUser();
  const formRef = useRef<HTMLFormElement>(null);
  const [inputValue, setInputValue] = useState('');

  const handleEmojiClick = (emoji: string) => {
    setInputValue((prev) => (prev ? `${prev} ${emoji}` : emoji));
    formRef.current?.querySelector('input')?.focus();
  };

  const [state, formAction] = useActionState(submitEmotion, initialState);

  useEffect(() => {
    if (state.success) {
        onFormSubmit(state);
        setInputValue('');
        formRef.current?.reset();
    }
  }, [state, onFormSubmit]);

  return (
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
  );
}

function CameraEmotionForm({ onFormSubmit }: { onFormSubmit: (state: EmotionFormState) => void }) {
  const { user } = useUser();
  const [state, formAction] = useActionState(submitEmotion, initialState);
  const [isCameraLoading, setIsCameraLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasCameraPermission, setHasCameraPermission] = useState(true);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let stream: MediaStream | null = null;
  
    const getCameraPermission = async () => {
      if (capturedImage) return;
  
      setIsCameraLoading(true);
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setHasCameraPermission(false);
        setIsCameraLoading(false);
        toast({
          variant: 'destructive',
          title: 'Camera Not Supported',
          description: 'Your browser does not support camera access.',
        });
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
        setHasCameraPermission(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings.',
        });
      } finally {
        setIsCameraLoading(false);
      }
    };
  
    getCameraPermission();
  
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [capturedImage, toast]);

  useEffect(() => {
    if (state.success) {
        onFormSubmit(state);
        setCapturedImage(null);
    } else if (!state.success && state.message) {
        toast({
            variant: 'destructive',
            title: 'Oops!',
            description: state.message
        });
    }
  }, [state, onFormSubmit, toast]);

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUri = canvas.toDataURL('image/png');
        setCapturedImage(dataUri);

        const stream = video.srcObject as MediaStream;
        if (stream) {
          stream.getTracks().forEach(track => track.stop());
        }
      }
    }
  };

  const retakePhoto = () => {
    setCapturedImage(null);
  };

  if (isCameraLoading && !capturedImage) {
    return <div className="flex justify-center p-8"><Spinner/></div>
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="userId" value={user?.uid} />
      {capturedImage && <input type="hidden" name="photoDataUri" value={capturedImage} />}
      {/* This input is needed to satisfy the schema when a photo is present */}
      <input type="hidden" name="input" value={capturedImage ? 'Photo' : ''} />

      <div className="relative aspect-video w-full overflow-hidden rounded-md border">
        {capturedImage ? (
            <img src={capturedImage} alt="Captured emotion" className="h-full w-full object-cover" />
        ) : (
            <video ref={videoRef} className="h-full w-full object-cover" autoPlay muted playsInline onLoadedData={() => setIsCameraLoading(false)} />
        )}

        {!hasCameraPermission && !isCameraLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/80">
                <Alert variant="destructive" className="w-4/5">
                    <AlertTitle>Camera Access Required</AlertTitle>
                    <AlertDescription>
                    Please allow camera access in your browser settings to use this feature.
                    </AlertDescription>
                </Alert>
            </div>
        )}
        <canvas ref={canvasRef} className="hidden" />
      </div>
      
      <div className="flex justify-center gap-4">
        {capturedImage ? (
            <>
                <Button type="button" variant="outline" size="lg" onClick={retakePhoto}>
                    <RefreshCcw />
                    <span>Retake</span>
                </Button>
                <SubmitButton />
            </>
        ) : (
            <Button type="button" size="lg" onClick={capturePhoto} disabled={!hasCameraPermission || isCameraLoading}>
                {isCameraLoading ? <Spinner /> : <Camera />}
                <span>Capture Photo</span>
            </Button>
        )}
      </div>

    </form>
  );
}

export function EmotionInputForm() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { addEmotionRecord } = useAppState();
  const { toast } = useToast();

  const handleFormSubmit = (state: EmotionFormState) => {
    if (state.success && state.newRecord && user && firestore) {
      const recordId = state.newRecord.id || new Date().toISOString();
      const newRecord: EmotionRecord = {
        ...state.newRecord,
        id: recordId,
        timestamp: state.newRecord.timestamp || Date.now(),
      };
      
      const docRef = doc(firestore, 'users', user.uid, 'emotionEntries', recordId);
      setDocumentNonBlocking(docRef, newRecord, { merge: true });

      addEmotionRecord(newRecord);
      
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
  }


  return (
    <Card>
      <CardContent className="p-0">
        <Tabs defaultValue="text" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="text">Text Input</TabsTrigger>
            <TabsTrigger value="camera">Camera</TabsTrigger>
          </TabsList>
          <TabsContent value="text" className="p-6">
            <TextEmotionForm onFormSubmit={handleFormSubmit}/>
          </TabsContent>
          <TabsContent value="camera" className="p-6">
            <CameraEmotionForm onFormSubmit={handleFormSubmit}/>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
