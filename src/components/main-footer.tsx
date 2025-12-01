
import Link from 'next/link';

const footerLinks = {
    'Stay Connected': [
      { title: 'Check out the blog', href: '#' },
      { title: 'Find us on Reddit', href: '#' },
      { title: 'Follow on X', href: '#' },
      { title: 'YouTube', href: '#' },
      { title: 'Attend an event', href: '#' },
    ],
    Support: [
      { title: 'Contact support', href: '#' },
      { title: 'Stack Overflow', href: '#' },
      { title: 'Slack community', href: '#' },
      { title: 'Google group', href: '#' },
    ],
    Firebase: [
      { title: 'Developer Guides', href: '#' },
      { title: 'API Reference', href: '#' },
      { title: 'Samples', href: '#' },
      { title: 'GitHub', href: '#' },
    ],
    More: [
      { title: 'Release notes', href: '#' },
      { title: 'Brand guidelines', href: '#' },
      { title: 'FAQs', href: '#' },
      { title: 'Terms', href: '#' },
      { title: 'Privacy', href: '#' },
    ],
  };

export function MainFooter() {
    return (
        <footer className="bg-card border-t text-card-foreground">
             <div className="container mx-auto px-4 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                {Object.entries(footerLinks).map(([title, links]) => (
                    <div key={title}>
                    <h4 className="font-semibold mb-4 text-foreground">{title}</h4>
                    <ul className="space-y-3">
                        {links.map((link) => (
                        <li key={link.title}>
                            <Link
                            href={link.href}
                            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                            >
                            {link.title}
                            </Link>
                        </li>
                        ))}
                    </ul>
                    </div>
                ))}
                </div>
            </div>
        </footer>
    )
}
