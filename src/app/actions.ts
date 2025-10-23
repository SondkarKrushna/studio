'use server';

import { analyzeStudentEmotion } from '@/ai/flows/analyze-student-emotion';
import { generateAdaptiveFeedback } from '@/ai/flows/generate-adaptive-feedback';
import { analyzeStudentEmotionFromImage } from '@/ai/flows/analyze-student-emotion-from-image';
import { Emotion, EmotionRecord } from '@/lib/types';
import { z } from 'zod';
import { getAuth } from 'firebase-admin/auth';
import { initializeAdmin } from '@/firebase/admin';
import { UserRecord } from 'firebase-admin/lib/auth/user-record';
import { getFirestore } from 'firebase-admin/firestore';

const emotionFormSchema = z.object({
  userId: z.string(),
  input: z.string().min(1, 'Please enter how you are feeling.'),
});

export type EmotionFormState = {
  success: boolean;
  message: string;
  newRecord?: Omit<EmotionRecord, 'id' | 'timestamp'> & { id?: string; timestamp?: number };
};

export async function submitEmotion(
  prevState: EmotionFormState,
  formData: FormData
): Promise<EmotionFormState> {
  const input = formData.get('input');
  const photoDataUri = formData.get('photoDataUri');

  const validatedFields = emotionFormSchema.safeParse({
    userId: formData.get('userId'),
    input: input || (photoDataUri ? 'Photo' : ''),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.flatten().fieldErrors.input?.[0] ?? 'Invalid input.',
    };
  }

  const { userId } = validatedFields.data;
  const submissionInput = validatedFields.data.input;

  try {
    let emotion: Emotion;
    if (photoDataUri) {
      const emotionResult = await analyzeStudentEmotionFromImage({ photoDataUri: photoDataUri as string });
      if (!emotionResult || !emotionResult.emotion) {
        throw new Error('Failed to analyze emotion from image.');
      }
      emotion = emotionResult.emotion;
    } else if (input) {
      const emotionResult = await analyzeStudentEmotion({ input: input as string });
      if (!emotionResult || !emotionResult.emotion) {
        throw new Error('Failed to analyze emotion.');
      }
      emotion = emotionResult.emotion;
    } else {
        return {
            success: false,
            message: 'No input provided.'
        }
    }


    const feedbackResult = await generateAdaptiveFeedback({
      emotion,
      input: submissionInput,
    });
    if (!feedbackResult || !feedbackResult.feedback) {
      throw new Error('Failed to generate feedback.');
    }
    const feedback = feedbackResult.feedback;

    const newRecord = {
      userId,
      input: submissionInput,
      emotion,
      feedback,
    };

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

const signUpSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export type SignUpFormState = {
  success: boolean;
  message: string;
  user?: UserRecord;
};

export async function signUpWithEmail(formData: FormData): Promise<SignUpFormState> {
  const validatedFields = signUpSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    const errors = validatedFields.error.flatten().fieldErrors;
    const message = Object.values(errors).flat().join(', ');
    return {
      success: false,
      message: message ?? 'Invalid input.',
    };
  }

  const { name, email, password } = validatedFields.data;

  try {
    const adminApp = initializeAdmin();
    if (!adminApp) {
      return {
        success: false,
        message: 'Server is not configured for email sign-up. Please use Google or GitHub.',
      };
    }

    const auth = getAuth(adminApp);

    const userRecord = await auth.createUser({
      email,
      password,
      displayName: name,
    });

    return { success: true, message: 'User created successfully.', user: userRecord };
  } catch (error: any) {
    console.error('Error creating user:', error);
    let message = 'An unexpected error occurred.';
    if (error.code === 'auth/email-already-exists') {
      message = 'This email address is already in use.';
    } else if (error.code === 'auth/weak-password') {
      message = 'The password is too weak.';
    }
    return { success: false, message };
  }
}
