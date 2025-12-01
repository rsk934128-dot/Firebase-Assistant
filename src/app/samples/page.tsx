import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const samples = [
  {
    title: 'Real-time Chat App',
    description: 'A complete real-time chat application built with Firestore and Firebase Authentication.',
    tags: ['Firestore', 'Auth', 'React'],
    href: '#'
  },
  {
    title: 'Image Resizing Function',
    description: 'A Cloud Function that automatically resizes images uploaded to a Cloud Storage bucket.',
    tags: ['Functions', 'Storage'],
    href: '#'
  },
  {
    title: 'Custom Auth with Next.js',
    description: 'Integrate Firebase Authentication into a Next.js app with server-side rendering.',
    tags: ['Auth', 'Next.js', 'Functions'],
    href: '#'
  },
  {
    title: 'AI-Powered Content Generation',
    description: 'Use Genkit and Gemini to generate content based on user prompts and save it to Firestore.',
    tags: ['Genkit', 'Gemini', 'Firestore'],
    href: '#'
  },
  {
    title: 'E-commerce Analytics',
    description: 'Track e-commerce events and user behavior with Google Analytics for Firebase.',
    tags: ['Analytics', 'E-commerce'],
    href: '#'
  },
  {
    title: 'Remote Config A/B Testing',
    description: 'Implement A/B tests for new features using Firebase Remote Config.',
    tags: ['Remote Config', 'A/B Testing'],
    href: '#'
  },
];

export default function SamplesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold">Firebase Samples</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Explore fully working example apps and templates to get started faster.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {samples.map((sample) => (
              <Link key={sample.title} href={sample.href} className="block hover:scale-[1.02] transition-transform">
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle>{sample.title}</CardTitle>
                    <CardDescription className="pt-2">{sample.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end">
                    <div className="flex flex-wrap gap-2">
                      {sample.tags.map((tag) => (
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
