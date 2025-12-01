import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">Welcome to Firebase Studio</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Your AI-powered environment to rapidly prototype, build, and ship full-stack applications with ease.
          </p>
          <div className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Start Building Now</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Dive in and start creating. Describe what you want to build, and let the AI assistant help you bring your ideas to life.
                </p>
                <Button asChild>
                  <Link href="/">
                    Go back to Home
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
