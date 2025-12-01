import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Library, Laptop, FileText, Lightbulb, ArrowRight } from 'lucide-react';

const resources = [
  {
    icon: Library,
    title: 'Guides',
    description:
      'Descriptive how-to content with both high-level introductions and step-by-step workflows for using Firebase products.',
    link: '#',
    linkText: 'Find Guides',
  },
  {
    icon: Laptop,
    title: 'Codelabs',
    description:
      'Guided tutorials with hands-on coding to develop practical experience and build working code and apps.',
    link: '#',
    linkText: 'Start a Codelab',
  },
  {
    icon: FileText,
    title: 'Reference documentation',
    description:
      'Formal reference documentation for Firebase SDKs, Firebase REST APIs, and Firebase tools.',
    link: '#',
    linkText: 'View Reference',
  },
  {
    icon: Lightbulb,
    title: 'Quickstarts and samples',
    description:
      'Fully working code to get started fast and see real-world integrations of Firebase features.',
    link: '#',
    linkText: 'Explore Samples',
  },
];

export function LearningResources() {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Documentation and Learning Content
      </h2>
      <p className="max-w-2xl mx-auto text-center text-muted-foreground mb-12">
        Whether you learn by reading or by doing, Firebase offers you many resources to become
        skillful with our products.
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {resources.map((resource) => (
          <Card key={resource.title} className="flex flex-col">
            <CardHeader className="flex-grow">
              <div className="mb-4">
                <resource.icon className="h-10 w-10 text-primary" />
              </div>
              <CardTitle>{resource.title}</CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="outline" className="w-full">
                <a href={resource.link}>
                  {resource.linkText}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
