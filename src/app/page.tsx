
import { Header } from '@/components/header';
import { FeatureExplanation } from '@/components/feature-explanation';
import { Separator } from '@/components/ui/separator';
import { HeroSection } from '@/components/hero-section';
import { CodeSnippetSection } from '@/components/code-snippet-section';
import { ExploreProductsSection } from '@/components/explore-products-section';
import { LearningSection } from '@/components/learning-section';
import { MainFooter } from '@/components/main-footer';


export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="flex-grow">
        <HeroSection />
        <div className="container mx-auto px-4 py-12 md:py-16 space-y-12 md:space-y-20">
          <FeatureExplanation />
          <Separator />
          <CodeSnippetSection />
        </div>
        <ExploreProductsSection />
        <div className="container mx-auto px-4 py-12 md:py-16 space-y-12 md:space-y-20">
            <LearningSection />
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
