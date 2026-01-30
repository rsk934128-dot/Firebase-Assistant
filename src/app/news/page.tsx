import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const newsItems = [
  {
    title: 'Firebase Genkit now Generally Available',
    description: 'Build production-ready AI-powered features for your apps with our new open-source framework. Integrates seamlessly with Gemini.',
    tags: ['Genkit', 'AI', 'Release'],
    date: '3 days ago',
    href: '#'
  },
  {
    title: 'Firestore gains new vector search capabilities',
    description: 'We are excited to announce native vector embeddings and search in Cloud Firestore, enabling powerful semantic search and AI applications.',
    tags: ['Firestore', 'AI', 'Beta'],
    date: '1 week ago',
    href: '#'
  },
  {
    title: 'Security Alert: New Best Practices for Securing Cloud Functions',
    description: 'A comprehensive guide to securing your serverless backend, including IAM roles, secrets management, and egress controls.',
    tags: ['Security', 'Functions'],
    date: '2 weeks ago',
    href: '#'
  },
  {
    title: 'Firebase Hosting supports Next.js 15',
    description: 'Deploy your Next.js 15 applications with zero configuration on Firebase Hosting. Enjoy automatic caching, global CDN, and more.',
    tags: ['Hosting', 'Next.js', 'Release'],
    date: '3 weeks ago',
    href: '#'
  },
  {
    title: 'Introducing the new Firebase Assistant Studio',
    description: 'A new way to interact with Firebase, build prototypes, and generate code using a conversational AI assistant.',
    tags: ['Blog', 'AI', 'Firebase'],
    date: '1 month ago',
    href: '#'
  },
  {
    title: 'Crashlytics adds support for ANR grouping',
    description: 'Android "Application Not Responding" errors are now intelligently grouped, helping you identify and fix stability issues faster.',
    tags: ['Crashlytics', 'Android', 'Release'],
    date: '1 month ago',
    href: '#'
  },
];

export default function NewsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold">Firebase News & Updates</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Stay up-to-date with the latest releases, articles, and security announcements from the Firebase team.
          </p>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map((item) => (
              <Link key={item.title} href={item.href} className="block hover:scale-[1.02] transition-transform">
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle>{item.title}</CardTitle>
                    <CardDescription className="pt-2">{item.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-end justify-between">
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <Badge key={tag} variant={
                            tag === 'Release' ? 'default' :
                            tag === 'Security' ? 'destructive' :
                            'secondary'
                        }>{tag}</Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground self-end">{item.date}</p>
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
