'use server';

import { analyzeStudentEmotion } from '@/ai/flows/analyze-student-emotion';
import { generateAdaptiveFeedback } from '@/ai/flows/generate-adaptive-feedback';
import { Emotion, EmotionRecord } from '@/lib/types';
import { z } from 'zod';

const formSchema = z.object({
  userId: z.string(),
  input: z.string().min(1, 'Please enter how you are feeling.'),
});

export type FormState = {
  success: boolean;
  message: string;
  newRecord?: EmotionRecord;
};

export async function submitEmotion(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    userId: formData.get('userId'),
    input: formData.get('input'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.flatten().fieldErrors.input?.[0] ?? 'Invalid input.',
    };
  }
  
  const { userId, input } = validatedFields.data;

  try {
    const emotionResult = await analyzeStudentEmotion({ input });
    if (!emotionResult || !emotionResult.emotion) {
      throw new Error('Failed to analyze emotion.');
    }
    const emotion = emotionResult.emotion as Emotion;

    const feedbackResult = await generateAdaptiveFeedback({
      emotion,
      input,
    });
    if (!feedbackResult || !feedbackResult.feedback) {
      throw new Error('Failed to generate feedback.');
    }
    const feedback = feedbackResult.feedback;

    const newRecord: EmotionRecord = {
      id: new Date().toISOString(),
      userId,
      input,
      emotion,
      feedback,
      timestamp: Date.now(),
    };

    // In a real application, you would save this record to a database (e.g., MongoDB).
    // For this example, we are returning it to be managed by the client state.
    
    return { success: true, message: 'Feedback generated.', newRecord };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    return {
      success: false,
      message: `Error: ${errorMessage}`,
    };
  }
}
