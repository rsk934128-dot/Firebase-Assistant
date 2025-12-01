import Header from '@/components/header';
import HeroSection from '@/components/hero-section';
import FeatureExplanation from '@/components/feature-explanation';
import Separator from '@/components/ui/separator';
import CodeSnippetSection from '@/components/code-snippet-section';
import ExploreProductsSection from '@/components/explore-products-section';
import LearningSection from '@/components/learning-section';
import MainFooter from '@/components/main-footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">
        <HeroSection />

        <section className="px-6 md:px-12 lg:px-24 py-12">
          <FeatureExplanation />
        </section>

        <Separator />

        <CodeSnippetSection />
        <ExploreProductsSection />
        <LearningSection />
      </main>

      <MainFooter />
    </div>
  );
}
