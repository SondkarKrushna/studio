'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating adaptive feedback based on detected student emotion.
 *
 * It includes:
 * - `generateAdaptiveFeedback`:  The exported function to generate feedback.
 * - `GenerateAdaptiveFeedbackInput`: The input type for the function.
 * - `GenerateAdaptiveFeedbackOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAdaptiveFeedbackInputSchema = z.object({
  emotion: z
    .enum(['happy', 'sad', 'confused', 'angry', 'neutral'])
    .describe('The detected emotion of the student.'),
  input: z.string().describe('The original input from the student (text or emoji).'),
});

export type GenerateAdaptiveFeedbackInput = z.infer<
  typeof GenerateAdaptiveFeedbackInputSchema
>;

const GenerateAdaptiveFeedbackOutputSchema = z.object({
  feedback: z
    .string()
    .describe('Personalized, motivational feedback based on the detected emotion.'),
});

export type GenerateAdaptiveFeedbackOutput = z.infer<
  typeof GenerateAdaptiveFeedbackOutputSchema
>;

export async function generateAdaptiveFeedback(
  input: GenerateAdaptiveFeedbackInput
): Promise<GenerateAdaptiveFeedbackOutput> {
  return generateAdaptiveFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAdaptiveFeedbackPrompt',
  input: {schema: GenerateAdaptiveFeedbackInputSchema},
  output: {schema: GenerateAdaptiveFeedbackOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized, motivational feedback to students based on their detected emotion.

  The student's input was: {{{input}}}
  The detected emotion is: {{{emotion}}}

  Based on the student's emotion, provide a single sentence of feedback that is:
  - Supportive
  - Motivational
  - Actionable (if appropriate for the emotion)
  - Encouraging
  - Empathetic

  Ensure the feedback is tailored to the specific emotion expressed by the student.
  `,
});

const generateAdaptiveFeedbackFlow = ai.defineFlow(
  {
    name: 'generateAdaptiveFeedbackFlow',
    inputSchema: GenerateAdaptiveFeedbackInputSchema,
    outputSchema: GenerateAdaptiveFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
