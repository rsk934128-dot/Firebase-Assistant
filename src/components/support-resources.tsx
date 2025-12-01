import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy, Users } from 'lucide-react';
import { StackOverflowIcon, SlackIcon } from './icons';

const supportItems = [
  {
    icon: LifeBuoy,
    title: 'Contact support',
    href: '#',
  },
  {
    icon: StackOverflowIcon,
    title: 'Stack Overflow',
    href: '#',
  },
  {
    icon: SlackIcon,
    title: 'Slack community',
    href: '#',
  },
  {
    icon: Users,
    title: 'Google group',
    href: '#',
  },
];

export function SupportResources() {
  return (
    <section>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="text-2xl font-bold">Support</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-4">
            {supportItems.map((item, index) => (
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
