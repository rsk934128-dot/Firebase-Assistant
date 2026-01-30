'use server';

/**
 * @fileOverview An AI agent that suggests a relevant documentation page based on a user's search query.
 *
 * - smartSearch - A function that takes a search query and returns the most relevant page path.
 * - SmartSearchInput - The input type for the smartSearch function.
 * - SmartSearchOutput - The return type for the smartSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartSearchInputSchema = z.object({
  query: z.string().describe("The user's search query."),
});
export type SmartSearchInput = z.infer<typeof SmartSearchInputSchema>;

const SmartSearchOutputSchema = z.object({
  path: z
    .string()
    .describe(
      'The most relevant URL path for the query, e.g., /build or /ai.'
    ),
});
export type SmartSearchOutput = z.infer<typeof SmartSearchOutputSchema>;

export async function smartSearch(
  input: SmartSearchInput
): Promise<SmartSearchOutput> {
  return smartSearchFlow(input);
}

const pages = [
    { path: '/get-started', description: 'Add Firebase to your app, explore the console, and learn about Firebase projects.' },
    { path: '/build', description: 'Harness the power of Firebase to build your app with services like Authentication, Firestore, and Cloud Storage.' },
    { path: '/release-monitor', description: 'Ship your app with confidence using tools like Crashlytics, Performance Monitoring, and App Distribution.' },
    { path: '/engage', description: 'Grow your user base and keep them engaged with services like Cloud Messaging and In-App Messaging.' },
    { path: '/ai', description: 'Integrate the power of Gemini into your applications with Firebase Genkit and other AI extensions.' },
    { path: '/sdk-reference', description: 'Dive deep into the Firebase SDKs for Web, iOS, Android, and more.' },
    { path: '/chat', description: 'An AI chat assistant to ask questions about Firebase.' },
    { path: '/codelabs', description: 'Hands-on tutorials to build working apps and learn Firebase step-by-step.' },
    { path: '/samples', description: 'Explore fully working example apps and templates to get started faster.' },
    { path: '/privacy', description: 'The privacy policy for this application.' },
    { path: '/terms', description: 'The terms of service for this application.' },
];

const prompt = ai.definePrompt({
  name: 'smartSearchPrompt',
  input: {schema: SmartSearchInputSchema},
  output: {schema: SmartSearchOutputSchema},
  prompt: `You are a smart search engine for a Firebase documentation site. Your goal is to redirect the user to the most relevant page based on their search query.

Here are the available pages and their descriptions:
${pages.map(p => `- Path: ${p.path}, Description: ${p.description}`).join('\n')}

User Query: "{{query}}"

Based on the user's query, return the single most relevant URL path from the list above. The path should start with a '/'. If no page is clearly relevant, return '/docs' as a fallback.`,
});

const smartSearchFlow = ai.defineFlow(
  {
    name: 'smartSearchFlow',
    inputSchema: SmartSearchInputSchema,
    outputSchema: SmartSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
