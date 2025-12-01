import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Rss, Youtube, Twitter, Calendar } from 'lucide-react';
import { RedditIcon } from './icons';

const newsItems = [
  {
    icon: Rss,
    title: 'Check out the blog',
    href: '#',
  },
  {
    icon: RedditIcon,
    title: 'Find us on Reddit',
    href: '#',
  },
  {
    icon: Twitter,
    title: 'Follow on X',
    href: '#',
  },
  {
    icon: Youtube,
    title: 'Subscribe on YouTube',
    href: '#',
  },
  {
    icon: Calendar,
    title: 'Attend an event',
    href: '#',
  },
];

export function UpdatesNews() {
  return (
    <section>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Stay Connected</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {newsItems.map((item, index) => (
              <li key={index}>
                <a
                  href={item.href}
                  className="flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-card-foreground/5 transition-colors"
                >
                  <item.icon className="h-6 w-6 text-muted-foreground" />
                  <span className="font-medium text-foreground">{item.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
