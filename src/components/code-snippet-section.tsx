"use client";

import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

export default function CodeSnippetSection() {
  const [prompt, setPrompt] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateSnippet = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setOutput("");
    setError(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "An unknown error occurred");
      }
      
      const data = await res.json();
      
      const cleanedOutput = data.output
        .replace(/```(javascript|js|typescript|ts)?\n?/gi, '')
        .replace(/```/g, '')
        .trim();

      if (cleanedOutput) {
        setOutput(cleanedOutput);
      } else {
        setOutput("No output received.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to generate snippet.");
      setOutput("");
    }

    setLoading(false);
  };

  return (
    <section className="px-6 md:px-12 lg:px-24 py-16">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold">Code Snippet Generation</CardTitle>
            <CardDescription className="pt-2">
              Generate relevant code snippets for Firebase tasks using AI. Accelerate development with fully managed infrastructure, powered by Google Cloud.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-foreground"
              >
                Describe the snippet you want
              </label>
              <Textarea
                id="description"
                placeholder="e.g., A Cloud Function to resize images uploaded to Cloud Storage"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full min-h-[120px] resize-vertical"
              />
            </div>
            
            <Button
              onClick={generateSnippet}
              disabled={loading || !prompt.trim()}
              variant="default"
            >
              {loading ? "Generating..." : "Generate Snippet"}
            </Button>

            {error && (
              <Alert variant="destructive" className="mt-4">
                  <Terminal className="h-4 w-4" />
                  <AlertTitle>Error</AlertTitle>
                  <AlertDescription>
                    {error}
                  </AlertDescription>
              </Alert>
            )}

            {output && !error && (
              <div className="mt-4">
                <h3 className="font-semibold mb-2">Generated Snippet:</h3>
                <pre className="overflow-auto bg-muted p-3 rounded-md text-sm text-muted-foreground">
                    <code className="language-js">{output}</code>
                </pre>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
