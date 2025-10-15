'use server';

/**
 * @fileOverview Emotion analysis flow for student input.
 *
 * - analyzeStudentEmotion - Analyzes student input and detects the emotion.
 * - AnalyzeStudentEmotionInput - Input type for analyzeStudentEmotion.
 * - AnalyzeStudentEmotionOutput - Output type for analyzeStudentEmotion.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStudentEmotionInputSchema = z.object({
  input: z.string().describe('The student input (text or emoji).'),
});

export type AnalyzeStudentEmotionInput = z.infer<
  typeof AnalyzeStudentEmotionInputSchema
>;

const AnalyzeStudentEmotionOutputSchema = z.object({
  emotion: z
    .enum(['happy', 'sad', 'confused', 'angry', 'neutral'])
    .describe('The detected emotion.'),
});

export type AnalyzeStudentEmotionOutput = z.infer<
  typeof AnalyzeStudentEmotionOutputSchema
>;

export async function analyzeStudentEmotion(
  input: AnalyzeStudentEmotionInput
): Promise<AnalyzeStudentEmotionOutput> {
  return analyzeStudentEmotionFlow(input);
}

const analyzeStudentEmotionPrompt = ai.definePrompt({
  name: 'analyzeStudentEmotionPrompt',
  input: {schema: AnalyzeStudentEmotionInputSchema},
  output: {schema: AnalyzeStudentEmotionOutputSchema},
  prompt: `You are an AI that detects the emotion of a student based on their input.

  The emotion must be one of the following: happy, sad, confused, angry, neutral.

  Input: {{{input}}}

  Detect the emotion of the student.
  Return only the emotion.
  `,
});

const analyzeStudentEmotionFlow = ai.defineFlow(
  {
    name: 'analyzeStudentEmotionFlow',
    inputSchema: AnalyzeStudentEmotionInputSchema,
    outputSchema: AnalyzeStudentEmotionOutputSchema,
  },
  async input => {
    const {output} = await analyzeStudentEmotionPrompt(input);
    return output!;
  }
);
