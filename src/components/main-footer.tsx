
import Link from 'next/link';
import { RedditIcon, SlackIcon, StackOverflowIcon } from './icons';

const socialLinks = [
  { name: 'Check out the blog', href: '#' },
  { name: 'Find us on Reddit', href: '#', icon: RedditIcon },
  { name: 'Follow on X', href: '#' },
  { name: 'YouTube', href: '#' },
  { name: 'Attend an event', href: '#' },
];

const supportLinks = [
  { name: 'Contact support', href: '#' },
  { name: 'Stack Overflow', href: '#', icon: StackOverflowIcon },
  { name: 'Slack community', href: '#', icon: SlackIcon },
  { name: 'Google group', href: '#' },
];

const firebaseLinks = [
    { name: 'Developer Guides', href: '#' },
    { name: 'API Reference', href: '#' },
    { name: 'Samples', href: '#' },
    { name: 'GitHub', href: '#' },
]

const moreLinks = [
    { name: 'Release notes', href: '#' },
    { name: 'Brand guidelines', href: '#' },
    { name: 'FAQs', href: '#' },
    { name: 'Terms', href: '#' },
    { name: 'Privacy', href: '#' },
]


export function MainFooter() {
    return (
        <footer className="bg-card text-card-foreground border-t">
         <div className="container mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {socialLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="hover:text-primary hover:underline flex items-center gap-2">
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {supportLinks.map((link) => (
                <li key={link.name}>
                    <Link href={link.href} className="hover:text-primary hover:underline flex items-center gap-2">
                        {link.icon && <link.icon className="w-4 h-4" />}
                        {link.name}
                    </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Firebase</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {firebaseLinks.map((link) => (
                <li key={link.name}>
                    <Link href={link.href} className="hover:text-primary hover:underline">
                        {link.name}
                    </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">More</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {moreLinks.map((link) => (
                <li key={link.name}>
                    <Link href={link.href} className="hover:text-primary hover:underline">
                        {link.name}
                    </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        </div>
      </footer>
    )
}
