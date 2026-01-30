import { config } from 'dotenv';
config();

import '@/ai/flows/generate-firebase-code-snippet.ts';
import '@/ai/flows/summarize-firebase-documentation.ts';
import '@/ai/flows/suggest-firebase-features.ts';
import '@/ai/flows/chat-flow.ts';
import '@/ai/flows/smart-search-flow.ts';
