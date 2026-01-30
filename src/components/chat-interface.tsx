'use client';

import { useActionState } from 'react';
import { useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Bot, User, Send } from 'lucide-react';
import { chatAction, type ChatState } from '@/app/chat/actions';

const initialState: ChatState = {
  messages: [{
      role: 'model',
      content: "Hello! I'm your Firebase Assistant. How can I help you today?"
  }],
  error: null,
};

export default function ChatInterface() {
  const [state, formAction, isPending] = useActionState(chatAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll to bottom whenever messages change
    const viewport = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
    if (viewport) {
      viewport.scrollTop = viewport.scrollHeight;
    }
  }, [state.messages, isPending]);

  return (
    <Card className="h-[70vh] flex flex-col">
      <CardContent className="flex-grow flex flex-col p-0">
        <ScrollArea className="flex-grow p-6 mb-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {state.messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-4',
                  message.role === 'user' ? 'justify-end' : ''
                )}
              >
                {message.role === 'model' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-[80%] rounded-lg px-4 py-2.5 text-sm whitespace-pre-wrap',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted'
                  )}
                >
                  {message.content}
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8 border">
                    <AvatarFallback><User className="h-5 w-5" /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isPending && (
              <div className="flex items-start gap-4">
                <Avatar className="h-8 w-8 border">
                  <AvatarFallback><Bot className="h-5 w-5" /></AvatarFallback>
                </Avatar>
                <div className="bg-muted rounded-lg px-4 py-3 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]" />
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]" />
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-background">
          <form
            ref={formRef}
            action={(formData) => {
              formAction(formData);
              formRef.current?.reset();
            }}
            className="flex items-start gap-2"
          >
            <Textarea
              name="prompt"
              placeholder="Ask about Firestore rules, Cloud Functions, or anything else..."
              className="flex-grow resize-none"
              rows={1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (!isPending) {
                      formRef.current?.requestSubmit();
                  }
                }
              }}
              disabled={isPending}
            />
            <Button type="submit" disabled={isPending} size="icon" className="shrink-0">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send message</span>
            </Button>
          </form>
          {state.error && (
            <p className="text-sm text-destructive mt-2">{state.error}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
