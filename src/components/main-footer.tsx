'use client';

import Link from 'next/link';

export default function MainFooter() {
  return (
    <footer className="px-6 md:px-12 lg:px-24 py-16 bg-muted/40 text-muted-foreground">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-10">
        <div>
          <h4 className="font-semibold mb-4 text-foreground">Stay Connected</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-primary">Blog</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Reddit</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">X (Twitter)</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">YouTube</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Events</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-foreground">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-primary">Contact support</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Stack Overflow</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Slack</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Google Group</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-foreground">Firebase</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-primary">Developer Guides</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">API Reference</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Samples</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">GitHub</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4 text-foreground">More</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="#" className="hover:underline hover:text-primary">Release notes</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">Brand guidelines</Link></li>
            <li><Link href="#" className="hover:underline hover:text-primary">FAQs</Link></li>
            <li><Link href="/terms" className="hover:underline hover:text-primary">Terms</Link></li>
            <li><Link href="/privacy" className="hover:underline hover:text-primary">Privacy</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
