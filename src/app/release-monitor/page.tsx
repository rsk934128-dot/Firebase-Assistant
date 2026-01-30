
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function ReleaseMonitorPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Release & Monitor</h1>
            <p className="text-lg text-muted-foreground">
              Ship your app with confidence using Firebase’s robust release, quality, and monitoring tools. Debug issues faster, understand app performance, and deliver stable updates to your users.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">1. Firebase Crashlytics</h2>
            <p className="mt-4 text-muted-foreground">
              Crashlytics is a real-time crash reporting tool that helps you quickly identify where and why your app is crashing.
            </p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Real-time crash alerts</li>
                    <li>Issue grouping by root cause</li>
                    <li>Crash-free users dashboard</li>
                    <li>Logs, stack traces, and breadcrumbs</li>
                    <li>Velocity alerts (quickly identifies widespread issues)</li>
                </ul>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Initialize Crashlytics (Web)</h3>
                <CodeBlock>{`import { getAnalytics, logEvent } from "firebase/analytics";
import app from "@/lib/firebase";

const analytics = getAnalytics(app);
logEvent(analytics, "exception", {
  description: "Error loading user profile",
  fatal: false,
});`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Performance Monitoring</h2>
            <p className="mt-4 text-muted-foreground">Firebase Performance Monitoring helps you understand how your app is performing in the wild—tracking metrics like load times, network requests, and UI responsiveness.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Metrics</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>App start time</li>
                    <li>Screen rendering time</li>
                    <li>Network latency & payload sizes</li>
                    <li>HTTP errors</li>
                    <li>Custom performance traces</li>
                </ul>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Add Custom Trace</h3>
                <CodeBlock>{`import { trace } from "firebase/performance";

const t = trace(performance, "load_homepage");
t.start();

// expensive logic...

t.stop();`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Firebase App Distribution</h2>
            <p className="mt-4 text-muted-foreground">App Distribution helps you quickly deliver your app builds to testers, internal teammates, QA engineers, and other stakeholders.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Why Use App Distribution?</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Easy to upload Android & iOS builds</li>
                    <li>Invite testers via email or link</li>
                    <li>View tester feedback</li>
                    <li>Release notes for each build</li>
                    <li>Integrates with CI/CD pipelines</li>
                </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">4. Monitoring App Health (Analytics + Crashlytics)</h2>
             <p className="mt-4 text-muted-foreground">Firebase Analytics and Crashlytics work together to give you deep insights into:</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">What You Can Track</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Crash impact by device/OS/app version</li>
                    <li>User behavior before a crash</li>
                    <li>Release-by-release stability score</li>
                    <li>Funnel drop-offs tied to performance issues</li>
                </ul>
            </div>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. A/B Testing & Remote Config</h2>
            <p className="mt-4 text-muted-foreground">It's not just about monitoring—Firebase lets you dynamically tune app behavior without a full redeployment.</p>
            <div className="mt-4 space-y-4">
                <div>
                    <h3 className="font-semibold text-lg">Remote Config</h3>
                    <ul className="list-disc pl-5 text-muted-foreground">
                        <li>Toggle feature flags</li>
                        <li>Test new UI variants</li>
                        <li>Roll back instantly if something breaks</li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-lg">A/B Testing</h3>
                    <ul className="list-disc pl-5 text-muted-foreground">
                        <li>Experiment with prices, layouts, flows</li>
                        <li>Analyze results via Analytics</li>
                        <li>Rollout winning variant automatically</li>
                    </ul>
                </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. DebugView (Analytics)</h2>
            <p className="mt-4 text-muted-foreground">DebugView is excellent for viewing debug events in real-time:</p>
            <ul className="list-disc pl-5 text-muted-foreground mt-2">
                <li>Live events</li>
                <li>Parameter tracking</li>
                <li>User property inspection</li>
                <li>Filtering by device</li>
            </ul>
          </section>

           <section>
            <h2 className="text-3xl font-semibold border-b pb-2">7. Build → Release → Monitor (Workflow Overview)</h2>
            <CodeBlock>{`[ Develop ] → [ Test & Distribute ] → [ Release ] → [ Monitor ] → [ Improve ] → (Repeat)`}</CodeBlock>
            <p className="mt-4 text-muted-foreground">Firebase gives you tools for the entire lifecycle, ensuring you can achieve **faster delivery, a more stable app, and happier users**.</p>
          </section>

        </div>
      </main>
      <MainFooter />
    </div>
  );
}
