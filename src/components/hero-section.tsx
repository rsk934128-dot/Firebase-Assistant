
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, Rocket } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="w-full bg-card py-20 md:py-24">
      <div className="container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-primary mb-4">
          Firebase Developer Documentation
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          If you're already familiar with the suite of Firebase products, get started with the
          fundamentals—like adding Firebase to your app!
        </p>
        <form
          action="https://firebase.google.com/docs/search"
          method="get"
          target="_blank"
          className="max-w-xl mx-auto flex items-center gap-2"
        >
          <Input
            type="search"
            name="q"
            placeholder="Search Firebase Documentation..."
            className="flex-grow h-12 text-base"
            aria-label="Search Firebase Documentation"
          />
          <Button size="lg" type="submit">
            Search
            <ArrowRight className="ml-2" />
          </Button>
        </form>
        <p className="mt-6 text-base text-muted-foreground flex items-center justify-center gap-2">
          <Rocket className="h-5 w-5 text-primary" />
          Try out <span className="font-semibold text-foreground">Firebase Studio</span> to rapidly prototype,
          build, and ship full-stack AI-infused apps.
        </p>
      </div>
    </section>
  );
}
