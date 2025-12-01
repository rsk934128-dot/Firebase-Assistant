'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generateSnippetAction } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Terminal } from 'lucide-react';

const initialState = {
  codeSnippet: '',
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Generating...' : 'Generate Snippet'}
    </Button>
  );
}

export default function CodeSnippetSection() {
  const [state, formAction] = useFormState(generateSnippetAction, initialState);

  return (
    <section className="px-6 md:px-12 lg:px-24 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold">Code Snippet Generation</h2>
        <p className="mt-3 text-muted-foreground">
          Generate relevant code snippets for Firebase tasks using AI. Accelerate development with fully managed infrastructure, powered by Google Cloud.
        </p>

        <Card className="mt-6 p-4 shadow-sm">
          <CardContent className="p-2">
            <form action={formAction} className="space-y-4">
              <div className="space-y-2">
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-foreground mb-2"
                >
                  Describe the snippet you want
                </label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="e.g., A Cloud Function to resize images uploaded to Cloud Storage"
                  className="w-full min-h-[120px] resize-vertical"
                  required
                  minLength={10}
                />
                {state.error?.description && (
                  <p className="text-sm text-red-500">{state.error.description.join(', ')}</p>
                )}
              </div>

              <div className="flex items-center gap-3">
                <SubmitButton />
              </div>
            </form>

            {state.error?._errors && (
                <Alert variant="destructive" className="mt-4">
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                      {state.error._errors.join(', ')}
                    </AlertDescription>
                </Alert>
            )}

            {state.codeSnippet && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Generated Snippet:</h3>
                <pre className="overflow-auto bg-muted p-3 rounded-md text-sm text-muted-foreground">
                  <code className="language-js">{state.codeSnippet}</code>
                </pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
