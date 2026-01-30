'use client';

import Link from 'next/link';
import { useTheme } from './providers';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { FirebaseLogo } from './icons';
import { Menu, Moon, Sun } from 'lucide-react';

export default function Header() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-fallback bg-background/70 border-b">
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2 text-xl font-bold">
                <FirebaseLogo className="h-8 w-auto" />
                <span>Firebase Assistant</span>
              </Link>
              <div className="hidden md:flex items-center space-x-4 text-sm text-muted-foreground">
                <Link href="/docs" className="hover:text-foreground">Docs</Link>
                <Link href="/chat" className="hover:text-foreground">Chat</Link>
                <Link href="/codelabs" className="hover:text-foreground">Codelabs</Link>
                <Link href="/samples" className="hover:text-foreground">Samples</Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <Input
                  placeholder="Search docs..."
                  className="h-9"
                />
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggle}
                aria-label="Toggle theme"
                className="h-9 w-9"
              >
                {theme === 'light' ? <Moon/> : <Sun/>}
              </Button>

              {/* Mobile menu toggler */}
              <Button onClick={() => setOpen(!open)} className="sm:hidden" variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </div>
          </div>
        </nav>

        {/* Mobile nav */}
        {open && (
          <div className="sm:hidden border-t">
            <div className="container flex flex-col space-y-2 px-4 py-4 text-muted-foreground">
              <Link href="/docs" className="py-2 hover:text-foreground">Docs</Link>
              <Link href="/chat" className="py-2 hover:text-foreground">Chat</Link>
              <Link href="/codelabs" className="py-2 hover:text-foreground">Codelabs</Link>
              <Link href="/samples" className="py-2 hover:text-foreground">Samples</Link>
            </div>
          </div>
        )}
    </header>
  );
}
