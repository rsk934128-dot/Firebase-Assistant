
'use client';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useFormState, useFormStatus } from 'react-dom';
import { generateSnippetAction } from '@/app/actions';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Bot />}
      Generate Snippet
    </Button>
  );
}

export function CodeSnippetSection() {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const initialState = { codeSnippet: '', error: null };
  const [state, formAction] = useFormState(generateSnippetAction, initialState);

  useEffect(() => {
    if (state.error?._errors) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error._errors.join(', '),
      });
    } else if (state.error?.description) {
      // Don't show a toast for field errors, they are displayed inline
    } else if (state.codeSnippet) {
      toast({
        title: 'Snippet Generated',
        description: 'Your code snippet has been generated successfully.',
      });
    }
  }, [state, toast]);


  return (
    <section>
      <h2 className="text-3xl font-bold">Code Snippet Generation</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Generate relevant code snippets for Firebase tasks using AI.
          Accelerate development with fully managed infrastructure, powered by Google Cloud.
        </p>

        <form
          ref={formRef}
          action={formAction}
          className="mt-6 space-y-4 max-w-3xl"
        >
          <div>
            <Textarea
              name="description"
              placeholder="e.g., How to write a Cloud Function to resize images uploaded to Cloud Storage"
              className="w-full"
              rows={3}
            />
            {state.error?.description && (
              <p className="text-sm text-destructive mt-1">
                {state.error.description.join(', ')}
              </p>
            )}
          </div>
          <SubmitButton />
        </form>

        {state.codeSnippet && (
           <Card className="mt-8 max-w-3xl">
            <CardHeader>
                <CardTitle>Generated Snippet</CardTitle>
                <CardDescription>Copy and paste this into your project.</CardDescription>
            </CardHeader>
            <CardContent>
                <pre className="bg-muted p-4 rounded-md overflow-x-auto">
                    <code className="text-sm">{state.codeSnippet}</code>
                </pre>
            </CardContent>
           </Card>
        )}
    </section>
  );
}
