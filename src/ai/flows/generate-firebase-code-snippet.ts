'use server';

/**
 * @fileOverview Generates Firebase code snippets based on user descriptions.
 *
 * - generateFirebaseCodeSnippet - A function that generates the code snippet.
 * - GenerateFirebaseCodeSnippetInput - The input type for the generateFirebaseCodeSnippet function.
 * - GenerateFirebaseCodeSnippetOutput - The return type for the generateFirebaseCodeSnippet function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFirebaseCodeSnippetInputSchema = z.object({
  description: z
    .string()
    .describe(
      'A description of the Firebase task for which a code snippet is to be generated.'
    ),
});
export type GenerateFirebaseCodeSnippetInput = z.infer<
  typeof GenerateFirebaseCodeSnippetInputSchema
>;

const GenerateFirebaseCodeSnippetOutputSchema = z.object({
  codeSnippet: z
    .string()
    .describe('The generated code snippet for the Firebase task.'),
});
export type GenerateFirebaseCodeSnippetOutput = z.infer<
  typeof GenerateFirebaseCodeSnippetOutputSchema
>;

export async function generateFirebaseCodeSnippet(
  input: GenerateFirebaseCodeSnippetInput
): Promise<GenerateFirebaseCodeSnippetOutput> {
  return generateFirebaseCodeSnippetFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFirebaseCodeSnippetPrompt',
  input: {schema: GenerateFirebaseCodeSnippetInputSchema},
  output: {schema: GenerateFirebaseCodeSnippetOutputSchema},
  prompt: `You are an expert Firebase developer. Generate a Javascript code snippet that satisfies the following request: {{{description}}}. The code snippet should be complete and ready to be used in a NextJS application. Enclose code snippet in triple backticks.
`,
});

const generateFirebaseCodeSnippetFlow = ai.defineFlow(
  {
    name: 'generateFirebaseCodeSnippetFlow',
    inputSchema: GenerateFirebaseCodeSnippetInputSchema,
    outputSchema: GenerateFirebaseCodeSnippetOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
