
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { FeatureExplanation } from '@/components/feature-explanation';
import Link from 'next/link';
import { CodeSnippetGenerator } from '@/components/code-snippet-generator';
import { LearningResources } from '@/components/learning-resources';
import { UpdatesNews } from '@/components/updates-news';
import { SupportResources } from '@/components/support-resources';
import { Hero } from '@/components/hero';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow">
        <Hero />
        <div className="container mx-auto px-4 py-12 md:py-16 space-y-16 md:space-y-24">
          <CodeSnippetGenerator />
          <FeatureExplanation />
          <Separator />
          <LearningResources />
          <div className="grid lg:grid-cols-2 gap-12">
            <UpdatesNews />
            <SupportResources />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
