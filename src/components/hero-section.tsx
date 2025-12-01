
'use client';

import { Rocket } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="w-full bg-card py-20 md:py-24">
       <div className="container mx-auto text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-primary">
          Firebase Developer Documentation
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
          If you're already familiar with Firebase products, get started with the fundamentals—
          like adding Firebase to your app!
        </p>

        <p className="mt-6 text-base text-muted-foreground flex items-center justify-center gap-2">
          <Rocket className="h-5 w-5 text-primary" />
          Try out <span className="font-semibold text-foreground">Firebase Studio</span> to rapidly prototype,
          build, and ship full-stack AI-infused apps.
        </p>
      </div>
    </section>
  );
}
