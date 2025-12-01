import { FirebaseLogo } from './icons';

const footerLinks = {
  Learn: [
    { title: 'Developer guides', href: '#' },
    { title: 'SDK & API reference', href: '#' },
    { title: 'Samples', href: '#' },
    { title: 'Libraries', href: '#' },
    { title: 'GitHub', href: '#' },
  ],
  'Stay connected': [
    { title: 'Check out the blog', href: '#' },
    { title: 'Find us on Reddit', href: '#' },
    { title: 'Follow on X', href: '#' },
    { title: 'Subscribe on YouTube', href: '#' },
    { title: 'Attend an event', href: '#' },
  ],
  Support: [
    { title: 'Contact support', href: '#' },
    { title: 'Stack Overflow', href: '#' },
    { title: 'Slack community', href: '#' },
    { title: 'Google group', href: '#' },
    { title: 'Release notes', href: '#' },
    { title: 'Brand guidelines', href: '#' },
    { title: 'FAQs', href: '#' },
  ],
  'Google Developers': [
    { title: 'Android', href: '#' },
    { title: 'Chrome', href: '#' },
    { title: 'Firebase', href: '#' },
    { title: 'Google Cloud Platform', href: '#' },
    { title: 'All products', href: '#' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <FirebaseLogo className="h-8 w-auto" />
              <span className="text-xl font-bold">Firebase</span>
            </div>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.title}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <div className="flex gap-4 mb-4 md:mb-0">
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Privacy</a>
          </div>
          <div className="text-center md:text-right">
            <span>Language: English</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
