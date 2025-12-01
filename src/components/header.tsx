
import Link from 'next/link';
import { FirebaseLogo } from '@/components/icons';
import { Button } from './ui/button';
import { Github } from 'lucide-react';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <FirebaseLogo className="h-8 w-auto" />
          <span className="text-xl font-bold tracking-tight">Firebase Assistant</span>
        </Link>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <a href="https://github.com/Firebase" target="_blank" rel="noreferrer noopener">
              <Github />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
