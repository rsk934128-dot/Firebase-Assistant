
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Bot } from 'lucide-react';

export function CodeSnippetSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold">Code Snippet Generation</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Generate relevant code snippets for Firebase tasks using AI.
          Accelerate development with fully managed infrastructure, powered by Google Cloud.
        </p>

        <div className="mt-6">
          <Input
            type="text"
            placeholder="e.g., How to write a Cloud Function to resize images uploaded to Cloud Storage"
            className="w-full max-w-3xl border rounded-lg py-3 px-4"
          />
          <Button className="mt-4 px-6 py-3 rounded-lg font-semibold">
            Generate Snippet
          </Button>
        </div>
    </section>
  );
}
