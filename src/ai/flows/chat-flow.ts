'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';
import { Part } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

export const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});
export type ChatMessage = z.infer<typeof ChatMessageSchema>;

const model = googleAI('gemini-1.5-pro');

export async function continueConversation(
  messages: ChatMessage[]
): Promise<string> {
    
  const latestUserMessage = messages[messages.length - 1];
  const historyMessages = messages.slice(0, -1);

  if (!latestUserMessage || latestUserMessage.role !== 'user') {
    throw new Error('The last message must be from the user.');
  }

  const history: Part[] = historyMessages.map((msg) => ({
    role: msg.role,
    text: msg.content,
  }));

  const { text } = await ai.generate({
    model: model,
    prompt: latestUserMessage.content,
    history: history,
    system: `You are an expert Firebase and Google Cloud developer assistant. Your name is "Firebase Assistant". You are helpful, friendly, and an expert in all things Firebase, including Firestore, Authentication, Cloud Functions, Genkit, Security Rules, and more. Answer the user's questions clearly and provide code examples when helpful. Format code examples in markdown blocks. Keep your answers concise but comprehensive. You are speaking with a developer. You are part of an app called Firebase Assistant.`,
  });

  return text;
}
