'use server';

import { z } from 'zod';
import {
  continueConversation,
  type ChatMessage,
} from '@/ai/flows/chat-flow';

const chatSchema = z.object({
  prompt: z.string().min(1, { message: 'Message cannot be empty.' }),
});

export interface ChatState {
  messages: ChatMessage[];
  error: string | null;
}

export async function chatAction(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const validatedFields = chatSchema.safeParse({
    prompt: formData.get('prompt'),
  });

  if (!validatedFields.success) {
    return {
      messages: prevState.messages,
      error: validatedFields.error.flatten().fieldErrors.prompt?.[0] || 'Invalid input.',
    };
  }

  const { prompt } = validatedFields.data;

  // The conversation history is in the previous state
  const newMessages: ChatMessage[] = [
    ...prevState.messages,
    { role: 'user', content: prompt },
  ];

  try {
    const modelResponse = await continueConversation(newMessages);
    return {
      messages: [...newMessages, { role: 'model', content: modelResponse }],
      error: null,
    };
  } catch (e: any) {
    console.error(e);
    return {
      messages: newMessages, // Return messages up to the point of error
      error: e.message || 'The AI assistant failed to respond. Please try again.',
    };
  }
}
