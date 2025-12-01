'use client';

import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export default function FeatureExplanation() {
  return (
    <Card className="max-w-4xl mx-auto">
        <CardHeader>
            <CardTitle className="text-2xl font-semibold">Why Firebase Assistant?</CardTitle>
        </CardHeader>
      <CardContent>
      <p className="mt-3 text-muted-foreground">
        Firebase Assistant combines Firebase's managed infrastructure with Gemini-powered developer
        tools to speed up development: code snippet generation, documentation search, and AI-guided workflows.
      </p>
      <ul className="mt-4 list-disc pl-5 text-foreground space-y-2">
        <li>Quick access to Firebase docs and examples</li>
        <li>Generate Cloud Functions, Firestore rules, and more with AI</li>
        <li>Integrate Gemini/agent tools for automated developer tasks</li>
      </ul>
      </CardContent>
    </Card>
  );
}
