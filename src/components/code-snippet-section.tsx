'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Card, CardContent } from './ui/card';

export default function CodeSnippetSection() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  async function generate() {
    setLoading(true);
    setResult(null);
    try {
      // TODO: replace with real Gemini / backend call
      await new Promise((r) => setTimeout(r, 900));
      setResult(`// Mock snippet for: ${prompt}\nconsole.log('Hello Firebase');`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="px-6 md:px-12 lg:px-24 py-16">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold">Code Snippet Generation</h2>
        <p className="mt-3 text-muted-foreground">
          Generate relevant code snippets for Firebase tasks using AI. Accelerate development with fully managed infrastructure, powered by Google Cloud.
        </p>

        <Card className="mt-6 p-4 shadow-sm">
          <CardContent className="p-2">
            <label className="block text-sm font-medium text-foreground mb-2">Describe the snippet you want</label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., A Cloud Function to resize images uploaded to Cloud Storage"
              className="w-full min-h-[120px] resize-vertical"
            />

            <div className="mt-3 flex items-center gap-3">
              <Button
                onClick={generate}
                disabled={loading || prompt.trim() === ''}
              >
                {loading ? 'Generating...' : 'Generate Snippet'}
              </Button>

              <Button
                variant="outline"
                onClick={() => { setPrompt(''); setResult(null); }}
              >
                Clear
              </Button>
            </div>

            {result && (
              <pre className="mt-4 overflow-auto bg-muted p-3 rounded-md text-sm text-muted-foreground">
                <code>
                {result}
                </code>
              </pre>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
