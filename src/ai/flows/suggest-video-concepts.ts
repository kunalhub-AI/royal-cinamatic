'use server';
/**
 * @fileOverview This file implements a Genkit flow for suggesting creative video concepts.
 *
 * - suggestVideoConcepts - A function that triggers the AI to suggest video concepts.
 * - SuggestVideoConceptsInput - The input type for the suggestVideoConcepts function.
 * - SuggestVideoConceptsOutput - The return type for the suggestVideoConcepts function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SuggestVideoConceptsInputSchema = z.object({
  videoType: z.string().describe('The desired type of video (e.g., commercial, event, short film).'),
  description: z.string().describe('A short description or existing idea for the video.'),
});
export type SuggestVideoConceptsInput = z.infer<typeof SuggestVideoConceptsInputSchema>;

const SuggestVideoConceptsOutputSchema = z.object({
  concept: z.string().describe('A creative and refined video concept or enhancement suggestion.'),
});
export type SuggestVideoConceptsOutput = z.infer<typeof SuggestVideoConceptsOutputSchema>;

export async function suggestVideoConcepts(input: SuggestVideoConceptsInput): Promise<SuggestVideoConceptsOutput> {
  return suggestVideoConceptsFlow(input);
}

const suggestVideoConceptsPrompt = ai.definePrompt({
  name: 'suggestVideoConceptsPrompt',
  input: { schema: SuggestVideoConceptsInputSchema },
  output: { schema: SuggestVideoConceptsOutputSchema },
  prompt: `You are a highly creative video concept generator for a cinematography studio. Your task is to suggest a unique and compelling video concept or enhancement based on the user's desired video type and a brief description. Focus on cinematic quality and engaging storytelling. The output should be a refined concept that is ready for a client to consider.

Desired Video Type: {{{videoType}}}
Description: {{{description}}}

Please provide a creative concept based on the above information.`,
});

const suggestVideoConceptsFlow = ai.defineFlow(
  {
    name: 'suggestVideoConceptsFlow',
    inputSchema: SuggestVideoConceptsInputSchema,
    outputSchema: SuggestVideoConceptsOutputSchema,
  },
  async (input) => {
    const { output } = await suggestVideoConceptsPrompt(input);
    return output!;
  },
);
