'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

function ProductCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
}

export default function ExploreProductsSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-16 bg-muted/40">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">Explore Firebase Products</h2>

        <div className="mt-8 grid lg:grid-cols-3 gap-6">
          <div className='lg:col-span-1'>
            <h3 className="text-2xl font-semibold mb-2">Products to help you harness AI</h3>
            <p className="text-muted-foreground">
              Use Firebase and Gemini together to make development faster, easier, and better.
            </p>

            <ul className="mt-4 space-y-2 text-foreground">
              <li>• Access agentive tools through MCP server or Gemini CLI</li>
              <li>• Get AI-powered assistance in Firebase Console</li>
              <li>• Build AI-powered experiences using APIs and SDKs</li>
              <li>• Access Gemini models from your apps</li>
            </ul>

            <Link href="#" className="mt-4 inline-block text-primary font-medium hover:underline">Learn more →</Link>
          </div>

          <ProductCard title="Build">
            Build and deploy your Firebase-powered application with speed and confidence.
          </ProductCard>

          <ProductCard title="Run">
            Launch, monitor, and iterate confidently with Firebase tools.
          </ProductCard>
        </div>
      </div>
    </section>
  );
}
