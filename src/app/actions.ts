'use server';

import {
  generateFirebaseCodeSnippet,
} from '@/ai/flows/generate-firebase-code-snippet';
import { smartSearch } from '@/ai/flows/smart-search-flow';
import { redirect } from 'next/navigation';
import { z } from 'zod';

const snippetSchema = z.object({
  description: z.string().min(10, { message: 'Please provide a more detailed description.' }),
});

type FormState = {
  codeSnippet: string;
  error: {
    _errors?: string[];
    description?: string[];
  } | null;
};

export async function generateSnippetAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = snippetSchema.safeParse({
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      codeSnippet: '',
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generateFirebaseCodeSnippet({
      description: validatedFields.data.description,
    });
    // The model sometimes wraps the output in markdown code fences, let's clean it up.
    const cleanedSnippet = result.codeSnippet
      .replace(/```(javascript|js|typescript|ts)?\n?/gi, '')
      .replace(/```/g, '')
      .trim();

    return { codeSnippet: cleanedSnippet, error: null };
  } catch (e) {
    console.error(e);
    return {
      codeSnippet: '',
      error: { _errors: ['Failed to generate code snippet. Please try again later.'] },
    };
  }
}


const searchSchema = z.object({
  query: z.string().min(1, 'Search query cannot be empty.'),
});

export async function searchAction(formData: FormData) {
  const validatedFields = searchSchema.safeParse({
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    // Redirect to docs if query is empty or invalid
    redirect('/docs');
  }

  try {
    const result = await smartSearch({ query: validatedFields.data.query });
    redirect(result.path || '/docs');
  } catch (e) {
    console.error('Search action failed:', e);
    // Fallback on error
    redirect('/docs');
  }
}
