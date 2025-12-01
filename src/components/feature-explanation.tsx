import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Code, Rocket, CheckCircle } from 'lucide-react';

const aiFeatures = [
  'Use our MCP server or the Gemini CLI to access agentive tools for Firebase.',
  'Streamline development with an AI-powered collaborative assistant in the Firebase interfaces, like the console.',
  'Build AI-powered experiences in your apps using our APIs, SDKs, and toolkits.',
  'Access AI models directly from your apps, or use an open-source framework for sophisticated server-side AI development.',
];

const buildFeatures = [
  'Store and sync app data at global scale without managing servers.',
  'Build and deploy static and dynamic web apps without hassle.',
  'Protect user data and strengthen app security.',
  'Store data and set up server-side logic.',
];

const runFeatures = [
  'Improve app stability and performance.',
  'Iterate and dynamically update your app.',
  'Collect user feedback and test your app before release.',
  'Understand and engage with users.',
  'Optimize and personalize user experience.',
];

export function FeatureExplanation() {
  return (
    <section>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl md:text-3xl font-bold text-center">
            Explore Firebase Products
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible defaultValue="item-1" className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-primary" />
                  Products to help you harness AI
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-muted-foreground">
                <p className="mb-4">
                  Use Firebase and Gemini together to make development faster, easier, and better.
                </p>
                <ul className="space-y-2">
                  {aiFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="text-accent-foreground font-semibold mt-4 inline-block hover:underline">
                  Learn more
                </a>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                  <Code className="h-6 w-6 text-primary" />
                  Products to help you BUILD your app
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-muted-foreground">
                <p className="mb-4">
                  Get to market quickly and securely with products that can scale globally.
                  Accelerate your development with fully managed infrastructure, powered by Google
                  Cloud, so you can focus on what matters most.
                </p>
                <ul className="space-y-2">
                  {buildFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href="#" className="text-accent-foreground font-semibold mt-4 inline-block hover:underline">
                  Learn more
                </a>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3" className="border-b-0">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-3">
                  <Rocket className="h-6 w-6 text-primary" />
                  Products to help you RUN your app
                </div>
              </AccordionTrigger>
              <AccordionContent className="pt-2 text-muted-foreground">
                <p className="mb-4">
                  Run your app with confidence and deliver the best experience for your users.
                  Launch, monitor, and iterate with AI-assistive tools that help you optimize your
                  app's quality and experience.
                </p>
                <ul className="space-y-2">
                  {runFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 mt-0.5 text-green-500 shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                 <a href="#" className="text-accent-foreground font-semibold mt-4 inline-block hover:underline">
                  Learn more
                </a>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </section>
  );
}
