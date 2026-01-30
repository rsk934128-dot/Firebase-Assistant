
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';

const FeatureListItem = ({ children }: { children: React.ReactNode }) => (
    <li className="flex items-start gap-3">
        <CheckCircle className="h-5 w-5 mt-1 text-green-500 shrink-0" />
        <span className="text-muted-foreground">{children}</span>
    </li>
);

export default function StudioPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto">
          <header className="text-center space-y-3">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Firebase Studio</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your AI-powered environment to rapidly prototype, build, and ship full-stack applications with direct Firebase project integration.
            </p>
            <div className="pt-4">
                 <Button asChild>
                    <Link href="/chat">Start a Conversation</Link>
                </Button>
            </div>
          </header>

          <div className="mt-16 space-y-16">
            <section>
                <Card className='overflow-hidden'>
                    <CardHeader>
                        <CardTitle>The Vision: Your AI Development Partner</CardTitle>
                        <CardDescription>
                            Firebase Studio is more than a documentation site; it's a conversational IDE. Describe your app's needs, and let the AI assistant scaffold components, write server logic, and configure your Firebase services for you.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                         <ul className="space-y-3">
                            <FeatureListItem>
                                **Conversational Scaffolding:** Generate entire features—from UI components to backend functions—by describing them in plain English.
                            </FeatureListItem>
                             <FeatureListItem>
                                **Automated Configuration:** The assistant handles the boilerplate, like setting up Firebase config, installing SDKs, and creating necessary files.
                            </FeatureListItem>
                             <FeatureListItem>
                                **Iterative Building:** Start with a simple prompt and progressively add more complex features, with the AI maintaining context and code quality.
                            </FeatureListItem>
                        </ul>
                    </CardContent>
                </Card>
            </section>

             <section>
                 <Card className='overflow-hidden'>
                    <CardHeader>
                        <CardTitle>Direct Firebase Project Integration</CardTitle>
                        <CardDescription>
                            This is where the magic happens. By securely connecting your Firebase account, the Studio assistant gains the context needed to become a true extension of your team.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            <FeatureListItem>
                                **Security Rule Analysis:** Let the AI analyze your Firestore and Storage security rules to find potential vulnerabilities or inefficiencies.
                            </FeatureListItem>
                             <FeatureListItem>
                                **Schema-Aware Code Generation:** The assistant can read your Firestore data schema to generate perfectly typed queries and data manipulation functions.
                            </FeatureListItem>
                             <FeatureListItem>
                                **Automated Deployments:** After generating Cloud Functions or a new version of your app, instruct the assistant to deploy them directly to your project via Firebase Hosting and Functions. (Coming Soon)
                            </FeatureListItem>
                              <FeatureListItem>
                                **Cost & Usage Optimization:** Get suggestions on how to optimize your Firestore queries or structure your data to reduce costs. (Coming Soon)
                            </FeatureListItem>
                        </ul>
                    </CardContent>
                </Card>
            </section>

             <section>
                 <Card className='overflow-hidden'>
                    <CardHeader>
                        <CardTitle>How It Works</CardTitle>
                        <CardDescription>
                           Firebase Studio uses a secure OAuth flow to request read-only access to your Firebase project's metadata via the Firebase Management API. Your code and data are never read without your explicit permission.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="text-center">
                        <p className='text-muted-foreground'>
                            Ready to transform your development workflow?
                        </p>
                         <Button variant="outline" className="mt-4" disabled>
                            Connect Your Firebase Project (Coming Soon)
                        </Button>
                    </CardContent>
                </Card>
            </section>
          </div>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
