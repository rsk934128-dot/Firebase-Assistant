import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const codelabs = [
  {
    title: 'Build a Real-time Chat App with Firestore',
    description: 'A step-by-step guide to building a fully functional chat application using Firebase Authentication and Cloud Firestore.',
    tags: ['Firestore', 'Auth', 'Web'],
    href: '#'
  },
  {
    title: 'Get Started with Firebase for Flutter',
    description: 'Learn how to set up a Flutter app with Firebase and use core features like Authentication and Firestore.',
    tags: ['Flutter', 'Firestore', 'Mobile'],
    href: '#'
  },
  {
    title: 'Machine Learning with Firebase ML Kit',
    description: 'Recognize text in images with Firebase ML and Cloud Functions for Firebase.',
    tags: ['ML Kit', 'Functions', 'Web'],
    href: '#'
  },
  {
    title: 'Deploy a Next.js App with Firebase Hosting',
    description: 'Learn how to deploy your server-side rendered Next.js application to Firebase Hosting with ease.',
    tags: ['Hosting', 'Next.js', 'Web'],
    href: '#'
  },
  {
    title: 'Monitor App Performance with Firebase',
    description: 'Integrate Firebase Performance Monitoring into your app to gain insights into your app\'s performance characteristics.',
    tags: ['Performance', 'Mobile', 'Web'],
    href: '#'
  },
  {
    title: 'A/B Testing with Remote Config',
    description: 'Run experiments to test new features and UI changes using Firebase Remote Config and A/B Testing.',
    tags: ['Remote Config', 'A/B Testing'],
    href: '#'
  },
];

export default function CodelabsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold">Firebase Codelabs</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Hands-on tutorials to build working apps and learn Firebase step-by-step.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {codelabs.map((codelab) => (
              <Link key={codelab.title} href={codelab.href} className="block hover:scale-[1.02] transition-transform">
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle>{codelab.title}</CardTitle>
                    <CardDescription className="pt-2">{codelab.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end">
                    <div className="flex flex-wrap gap-2">
                      {codelab.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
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
