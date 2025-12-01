'use client';

import Link from 'next/link';
import { Button } from './ui/button';

export default function HeroSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-20 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight text-foreground">
          Firebase Developer Documentation
        </h1>

        <p className="mt-4 text-lg md:text-xl max-w-3xl text-muted-foreground">
          If you're already familiar with the suite of Firebase products, get started with the fundamentals — like adding Firebase to your app!
        </p>

        <p className="mt-6 text-base text-foreground font-medium">
          🚀 Try out <span className="font-semibold text-primary">Firebase Studio</span> to rapidly prototype, build, and ship full-stack AI-infused apps.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
                <Link href="/studio">
                    Try Firebase Studio
                </Link>
            </Button>
            <Button variant="outline" asChild>
                <Link href="/docs">
                    View docs
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
}
