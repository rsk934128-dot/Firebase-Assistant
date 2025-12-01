'use server';

/**
 * @fileOverview An AI agent that suggests relevant Firebase features based on the user's app description.
 *
 * - suggestFirebaseFeatures - A function that suggests Firebase features based on the app description.
 * - SuggestFirebaseFeaturesInput - The input type for the suggestFirebaseFeatures function.
 * - SuggestFirebaseFeaturesOutput - The return type for the suggestFirebaseFeatures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestFirebaseFeaturesInputSchema = z.object({
  appDescription: z
    .string()
    .describe("A description of the user's app and its needs."),
});
export type SuggestFirebaseFeaturesInput = z.infer<
  typeof SuggestFirebaseFeaturesInputSchema
>;

const SuggestFirebaseFeaturesOutputSchema = z.object({
  suggestedFeatures: z
    .string()
    .describe('A list of suggested Firebase features and products.'),
});
export type SuggestFirebaseFeaturesOutput = z.infer<
  typeof SuggestFirebaseFeaturesOutputSchema
>;

export async function suggestFirebaseFeatures(
  input: SuggestFirebaseFeaturesInput
): Promise<SuggestFirebaseFeaturesOutput> {
  return suggestFirebaseFeaturesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestFirebaseFeaturesPrompt',
  input: {schema: SuggestFirebaseFeaturesInputSchema},
  output: {schema: SuggestFirebaseFeaturesOutputSchema},
  prompt: `You are an AI assistant helping Firebase users discover relevant Firebase features and products for their app.\n\nGiven the following description of the user's app and its needs, suggest a list of Firebase features and products that they should explore. Provide a detailed explanation for each suggestion.\n\nApp Description: {{{appDescription}}}`,
});

const suggestFirebaseFeaturesFlow = ai.defineFlow(
  {
    name: 'suggestFirebaseFeaturesFlow',
    inputSchema: SuggestFirebaseFeaturesInputSchema,
    outputSchema: SuggestFirebaseFeaturesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
