'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/generate-adaptive-feedback.ts';
import '@/ai/flows/analyze-student-emotion.ts';
import '@/ai/flows/analyze-student-emotion-from-image.ts';
