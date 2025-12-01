
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { CheckCircle } from 'lucide-react';

export function ExploreProductsSection() {
  return (
    <section>
       <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Explore Firebase Products
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle className="text-xl">Products to help you harness AI</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                Use Firebase and Gemini together to make development faster, easier, and better.
                </p>
                <ul className="mt-4 space-y-2 text-sm">
                    <li className='flex items-start gap-2'><CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" /><span>Access agentive tools through MCP server or Gemini CLI</span></li>
                    <li className='flex items-start gap-2'><CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" /><span>Get AI-powered assistance in Firebase Console</span></li>
                    <li className='flex items-start gap-2'><CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" /><span>Build AI-powered experiences using APIs and SDKs</span></li>
                    <li className='flex items-start gap-2'><CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" /><span>Access Gemini models from your apps</span></li>
                </ul>
                <Link
                href="#"
                className="inline-block mt-4 text-accent-foreground font-medium hover:underline text-sm"
                >
                Learn more →
                </Link>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Products to help you BUILD your app</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                    Build and deploy your Firebase-powered application with speed and confidence.
                </p>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-xl">Products to help you RUN your app</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">
                 Launch, monitor, and iterate confidently with Firebase tools.
                </p>
            </CardContent>
        </Card>
      </div>
    </section>
  );
}
