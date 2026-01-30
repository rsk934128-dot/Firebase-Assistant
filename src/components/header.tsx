'use client';

import Link from 'next/link';
import { useTheme } from './providers';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { FirebaseLogo } from './icons';
import { Menu, Moon, Sun, Search } from 'lucide-react';
import { searchAction } from '@/app/actions';
import { useUser } from '@/firebase';
import { UserNav } from './user-nav';
import { Skeleton } from './ui/skeleton';

export default function Header() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const { user, loading } = useUser();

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
                <Link href="/news" className="hover:text-foreground">News</Link>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <form action={searchAction} className="hidden sm:block relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-foreground" />
                <Input
                  name="query"
                  placeholder="Search docs..."
                  className="h-9 pl-9"
                />
              </form>

              <Button
                variant="ghost"
                size="icon"
                onClick={toggle}
                aria-label="Toggle theme"
                className="h-9 w-9"
              >
                {theme === 'light' ? <Moon/> : <Sun/>}
              </Button>
              
              <div className="hidden sm:flex items-center">
                {loading ? (
                  <Skeleton className="h-8 w-8 rounded-full" />
                ) : user ? (
                  <UserNav />
                ) : (
                  <Button asChild variant="outline" size="sm">
                    <Link href="/login">Login</Link>
                  </Button>
                )}
              </div>


              {/* Mobile menu toggler */}
              <div className='sm:hidden flex items-center'>
                <Button onClick={() => setOpen(!open)} variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Toggle menu</span>
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile nav */}
        {open && (
          <div className="sm:hidden border-t">
            <div className="container flex flex-col space-y-2 px-4 py-4 text-muted-foreground">
              <Link href="/docs" className="py-2 hover:text-foreground" onClick={()=>setOpen(false)}>Docs</Link>
              <Link href="/chat" className="py-2 hover:text-foreground" onClick={()=>setOpen(false)}>Chat</Link>
              <Link href="/codelabs" className="py-2 hover:text-foreground" onClick={()=>setOpen(false)}>Codelabs</Link>
              <Link href="/samples" className="py-2 hover:text-foreground" onClick={()=>setOpen(false)}>Samples</Link>
              <Link href="/news" className="py-2 hover:text-foreground" onClick={()=>setOpen(false)}>News</Link>
              <div className="border-t pt-4 mt-2">
                {loading ? (
                    <Skeleton className="h-9 w-full" />
                ) : user ? (
                  <UserNav />
                ) : (
                  <Button asChild variant="outline" className='w-full'>
                    <Link href="/login">Login</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
    </header>
  );
}
