
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const resources = [
    {
      title: 'Guides',
      description: 'High-level overviews + step-by-step workflows.',
      linkText: 'Find Guides',
      link: '#',
    },
    {
      title: 'Codelabs',
      description: 'Hands-on tutorials to build working apps.',
      linkText: 'Start a Codelab',
      link: '#',
    },
    {
      title: 'Reference Docs',
      description: 'Complete documentation for SDKs & APIs.',
      linkText: 'View Reference',
      link: '#',
    },
    {
      title: 'Quickstarts & Samples',
      description: 'Fully working example apps & templates.',
      linkText: 'Explore Samples',
      link: '#',
    },
  ];

export function LearningSection() {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
        Documentation and Learning Content
      </h2>
      <p className="max-w-2xl mx-auto text-center text-muted-foreground mb-10">
        Whether you learn by reading or by doing, Firebase offers many resources to become
        skillful with its products.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {resources.map((resource) => (
            <Card key={resource.title} className="flex flex-col">
                <CardHeader className="flex-grow">
                    <CardTitle>{resource.title}</CardTitle>
                    <CardDescription>{resource.description}</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild variant="outline" className="w-full">
                        <Link href={resource.link}>
                        {resource.linkText}
                        <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        ))}
      </div>
    </section>
  );
}
