
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function EngagePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Engage</h1>
            <p className="text-lg text-muted-foreground">
              Grow your user base and keep them engaged with personalized communication, targeted campaigns, and behavior-driven automation powered by Firebase.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">1. Firebase Cloud Messaging (FCM)</h2>
            <p className="mt-4 text-muted-foreground">
              Firebase Cloud Messaging helps you send push notifications easily and at scale.
            </p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Free, unlimited push messaging</li>
                    <li>Target by device, country, language, topics</li>
                    <li>Delivery metrics and open-rate analytics</li>
                    <li>Support for Android, iOS, and Web</li>
                    <li>Integration with Notification Composer</li>
                </ul>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Send a Message (Server)</h3>
                <CodeBlock>{`import admin from "firebase-admin";

await admin.messaging().send({
  token,
  notification: {
    title: "Welcome!",
    body: "Thanks for installing our app.",
  },
});`}</CodeBlock>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Use Cases</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Feature announcements</li>
                    <li>Reminder notifications</li>
                    <li>Personalized engagement</li>
                    <li>Topic-based updates (e.g., “sports”, “finance”)</li>
                </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Firebase In-App Messaging</h2>
            <p className="mt-4 text-muted-foreground">In-App Messaging allows you to display contextual messages—like banners, popups, and modals—within your app.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Why It’s Powerful</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Trigger messages based on user actions</li>
                    <li>Segment users using Analytics audiences</li>
                    <li>Fully visual editor (no code required)</li>
                    <li>Promote new features, offers, onboarding steps</li>
                </ul>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-lg">Message Types</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Modal</li>
                    <li>Banner</li>
                    <li>Image-only</li>
                    <li>Card</li>
                </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Firebase Dynamic Links</h2>
            <p className="mt-4 text-muted-foreground">Smart URLs that survive installation and deep-link into the right screen.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Capabilities</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Convert ads into direct app installs</li>
                    <li>Deliver onboarding discounts</li>
                    <li>Shareable referral links</li>
                    <li>Track attribution with Analytics</li>
                </ul>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Example</h3>
                <p className="text-muted-foreground">User clicks → installs app → opens exactly the right screen with preserved parameters.</p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">4. Remote Config for Personalization</h2>
             <p className="mt-4 text-muted-foreground">Engaging more people doesn't mean sending the same message to everyone—Firebase enables you to implement smart personalization.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Personalization Uses</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Different onboarding flows</li>
                    <li>A/B tested message variants</li>
                    <li>Personalized home screen layout</li>
                    <li>Recommendation logic toggles</li>
                </ul>
            </div>
            <div className="mt-4">
              <h3 className="font-semibold text-lg">Example: Fetch a Variation</h3>
              <CodeBlock>{`import { getRemoteConfig, fetchAndActivate } from "firebase/remote-config";

const rc = getRemoteConfig();
await fetchAndActivate(rc);

const welcomeMessage = rc.getString("welcome_text");`}</CodeBlock>
            </div>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. Analytics for Targeting & Segmentation</h2>
            <p className="mt-4 text-muted-foreground">You can create audiences based on:</p>
            <div className="mt-4 space-y-2">
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>User behavior</li>
                    <li>App version</li>
                    <li>Location</li>
                    <li>Engagement time</li>
                    <li>Purchase history</li>
                    <li>Event frequency</li>
                </ul>
                 <p className="mt-4 text-muted-foreground">You can then use these audiences directly for:</p>
                 <ul className="list-disc pl-5 text-muted-foreground">
                    <li>In-App Messaging</li>
                    <li>Cloud Messaging</li>
                    <li>A/B Tests</li>
                    <li>Promotions</li>
                </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. Engagement Workflow (High-Level)</h2>
            <CodeBlock>{`[ Track Behavior ] → [ Build Audiences ] → [ Create Campaigns ]  
        ↓                       ↓  
   [ Measure Impact ] ← [ Optimize Messaging ]`}</CodeBlock>
             <p className="mt-4 text-muted-foreground">Firebase ensures:</p>
             <ul className="list-disc pl-5 text-muted-foreground mt-2">
                <li>More relevant communication</li>
                <li>Better user retention</li>
                <li>Higher LTV</li>
                <li>Reduced churn</li>
            </ul>
          </section>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
