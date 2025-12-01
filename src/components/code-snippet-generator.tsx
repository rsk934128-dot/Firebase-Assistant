'use client';

import { useState, useEffect } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { generateSnippetAction } from '@/app/actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal, Copy, Check, Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  codeSnippet: '',
  error: null as { _errors: string[] } | null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full md:w-auto">
      {pending ? (
        <>
          <Bot className="mr-2 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Bot className="mr-2" />
          Generate Snippet
        </>
      )}
    </Button>
  );
}

export function CodeSnippetGenerator() {
  const [state, formAction] = useFormState(generateSnippetAction, initialState);
  const { toast } = useToast();
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (state.error?._errors?.length) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error._errors[0],
      });
    }
  }, [state.error, toast]);

  const handleCopy = () => {
    if (state.codeSnippet) {
      navigator.clipboard.writeText(state.codeSnippet);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
      toast({
        title: 'Copied to clipboard!',
        description: 'The code snippet has been copied.',
      });
    }
  };

  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-bold">Code Snippet Generation</CardTitle>
          <CardDescription>
            Generate relevant code snippets for Firebase tasks using AI. Accelerate development with
            fully managed infrastructure, powered by Google Cloud.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-4">
            <div className="grid w-full gap-2">
              <Textarea
                name="description"
                placeholder="e.g., 'How to write a Cloud Function to resize images uploaded to a Cloud Storage bucket'"
                rows={4}
                required
                aria-label="Task description for code snippet generation"
              />
              {state.error?.description && (
                <p className="text-sm text-destructive">{state.error.description[0]}</p>
              )}
            </div>
            <SubmitButton />
          </form>

          {state.codeSnippet && (
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Generated Snippet:</h3>
              <div className="relative rounded-md bg-card-foreground/5">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 text-muted-foreground"
                  onClick={handleCopy}
                >
                  {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                  <span className="sr-only">Copy code</span>
                </Button>
                <pre className="p-4 rounded-md overflow-x-auto">
                  <code className="font-code text-sm text-foreground">{state.codeSnippet}</code>
                </pre>
              </div>
            </div>
          )}

          {state.error?._errors && state.error._errors.length > 0 && !state.codeSnippet && (
            <Alert variant="destructive" className="mt-6">
              <Terminal className="h-4 w-4" />
              <AlertTitle>Generation Failed</AlertTitle>
              <AlertDescription>{state.error._errors[0]}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
