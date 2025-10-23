'use server';

/**
 * @fileOverview Emotion analysis flow for student image.
 *
 * - analyzeStudentEmotionFromImage - Analyzes student image and detects the emotion.
 * - AnalyzeStudentEmotionFromImageInput - Input type for analyzeStudentEmotionFromImage.
 * - AnalyzeStudentEmotionFromImageOutput - Output type for analyzeStudentEmotionFromImage.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStudentEmotionFromImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a student's face, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});

export type AnalyzeStudentEmotionFromImageInput = z.infer<
  typeof AnalyzeStudentEmotionFromImageInputSchema
>;

const AnalyzeStudentEmotionFromImageOutputSchema = z.object({
  emotion: z
    .enum(['happy', 'sad', 'confused', 'angry', 'neutral'])
    .describe('The detected emotion from the image.'),
});

export type AnalyzeStudentEmotionFromImageOutput = z.infer<
  typeof AnalyzeStudentEmotionFromImageOutputSchema
>;

export async function analyzeStudentEmotionFromImage(
  input: AnalyzeStudentEmotionFromImageInput
): Promise<AnalyzeStudentEmotionFromImageOutput> {
  return analyzeStudentEmotionFromImageFlow(input);
}

const analyzeStudentEmotionFromImagePrompt = ai.definePrompt({
  name: 'analyzeStudentEmotionFromImagePrompt',
  input: {schema: AnalyzeStudentEmotionFromImageInputSchema},
  output: {schema: AnalyzeStudentEmotionFromImageOutputSchema},
  prompt: `You are an AI that detects the emotion of a student based on a photo of their face.

  The emotion must be one of the following: happy, sad, confused, angry, neutral.

  Photo: {{media url=photoDataUri}}

  Detect the emotion of the student.
  Return only the emotion.
  `,
});

const analyzeStudentEmotionFromImageFlow = ai.defineFlow(
  {
    name: 'analyzeStudentEmotionFromImageFlow',
    inputSchema: AnalyzeStudentEmotionFromImageInputSchema,
    outputSchema: AnalyzeStudentEmotionFromImageOutputSchema,
  },
  async input => {
    const {output} = await analyzeStudentEmotionFromImagePrompt(input);
    return output!;
  }
);
