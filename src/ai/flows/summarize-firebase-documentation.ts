'use server';

/**
 * @fileOverview Summarizes Firebase documentation from a given URL.
 *
 * - summarizeFirebaseDocumentation - A function that takes a URL and returns a summarized explanation of the page's content.
 * - SummarizeFirebaseDocumentationInput - The input type for the summarizeFirebaseDocumentation function.
 * - SummarizeFirebaseDocumentationOutput - The return type for the summarizeFirebaseDocumentation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFirebaseDocumentationInputSchema = z.object({
  url: z.string().url().describe('URL of the Firebase documentation page to summarize.'),
});
export type SummarizeFirebaseDocumentationInput = z.infer<
  typeof SummarizeFirebaseDocumentationInputSchema
>;

const SummarizeFirebaseDocumentationOutputSchema = z.object({
  summary: z
    .string()
    .describe('A summarized explanation of the Firebase documentation page.'),
});
export type SummarizeFirebaseDocumentationOutput = z.infer<
  typeof SummarizeFirebaseDocumentationOutputSchema
>;

export async function summarizeFirebaseDocumentation(
  input: SummarizeFirebaseDocumentationInput
): Promise<SummarizeFirebaseDocumentationOutput> {
  return summarizeFirebaseDocumentationFlow(input);
}

const summarizeFirebaseDocumentationPrompt = ai.definePrompt({
  name: 'summarizeFirebaseDocumentationPrompt',
  input: {schema: SummarizeFirebaseDocumentationInputSchema},
  output: {schema: SummarizeFirebaseDocumentationOutputSchema},
  prompt: `You are an expert in Firebase documentation. Summarize the content of the following documentation page so that a developer can quickly understand the key information without reading the entire document.

URL: {{{url}}}
`,
});

const summarizeFirebaseDocumentationFlow = ai.defineFlow(
  {
    name: 'summarizeFirebaseDocumentationFlow',
    inputSchema: SummarizeFirebaseDocumentationInputSchema,
    outputSchema: SummarizeFirebaseDocumentationOutputSchema,
  },
  async input => {
    const {output} = await summarizeFirebaseDocumentationPrompt(input);
    return output!;
  }
);
