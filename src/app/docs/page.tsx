import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const docSections = [
  {
    title: 'Get Started',
    description: 'Add Firebase to your app, explore the console, and learn about Firebase projects.',
    href: '/get-started'
  },
  {
    title: 'Build',
    description: 'Harness the power of Firebase to build your app with services like Authentication, Firestore, and Cloud Storage.',
    href: '/build'
  },
  {
    title: 'Release & Monitor',
    description: 'Ship your app with confidence using tools like Crashlytics, Performance Monitoring, and App Distribution.',
    href: '/release-monitor'
  },
  {
    title: 'Engage',
    description: 'Grow your user base and keep them engaged with services like Cloud Messaging and In-App Messaging.',
    href: '/engage'
  },
  {
    title: 'AI',
    description: 'Integrate the power of Gemini into your applications with Firebase Genkit and other AI extensions.',
    href: '/ai'
  },
    {
    title: 'SDK Reference',
    description: 'Dive deep into the Firebase SDKs for Web, iOS, Android, and more.',
    href: '/sdk-reference'
  }
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold">Firebase Documentation</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore guides, references, and resources to build and grow your app with Firebase.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {docSections.map((section) => (
              <Link key={section.title} href={section.href} className="block group">
                <Card className="h-full flex flex-col transition-all duration-200 group-hover:border-primary group-hover:shadow-lg">
                  <CardHeader>
                    <CardTitle>{section.title}</CardTitle>
                    <CardDescription className="pt-2">{section.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end justify-end">
                     <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-200 group-hover:translate-x-1 group-hover:text-primary" />
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
