
'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Bot } from 'lucide-react';

export function CodeSnippetSection() {
  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-bold">Code Snippet Generation</CardTitle>
          <CardDescription>
            Generate relevant code snippets for Firebase tasks using AI. Accelerate development
            with fully managed infrastructure, powered by Google Cloud.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              type="text"
              placeholder="e.g., How to write a Cloud Function to resize images uploaded to Cloud Storage"
              className="h-12 text-base"
            />
            <Button size="lg">
              <Bot className="mr-2" />
              Generate Snippet
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
