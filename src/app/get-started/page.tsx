
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function GetStartedPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Get Started with Firebase</h1>
            <p className="text-lg text-muted-foreground">
              Add Firebase to your app, explore the console, and learn how Firebase projects work.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">1. What is Firebase?</h2>
            <p className="mt-4 text-muted-foreground">
              Firebase is a Google developer platform that provides multiple services necessary for app development, including Authentication, a Database, Storage, Hosting, Cloud Functions, and Analytics.
            </p>
            <p className="mt-2 text-muted-foreground">
              Using Firebase lets you focus on feature development without worrying about backend infrastructure.
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Create or Access Your Firebase Project</h2>
            <p className="mt-4 text-muted-foreground">To start using Firebase, you first need to create a project.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">✔️ Step 1 — Go to the Firebase Console</h3>
                <p>Firebase Console: <Link href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">https://console.firebase.google.com</Link></p>
                <h3 className="font-semibold text-lg">✔️ Step 2 — Create a New Project</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Click “Add project” → Enter a project name</li>
                    <li>Enable/Disable Google Analytics</li>
                    <li>Click Create</li>
                </ul>
                <h3 className="font-semibold text-lg">✔️ Step 3 — Project Dashboard</h3>
                <p className="text-muted-foreground">You can manage all Firebase services from your Project Overview dashboard.</p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Add Firebase to Your Web App</h2>
            <p className="mt-4 text-muted-foreground">If you're building a web app with Next.js or React:</p>
            <div className="mt-4 space-y-4">
                <div>
                    <h3 className="font-semibold text-lg">✔️ Step 1 — Install Firebase SDK</h3>
                    <CodeBlock>{`npm install firebase`}</CodeBlock>
                </div>
                <div>
                    <h3 className="font-semibold text-lg">✔️ Step 2 — Add Firebase Config</h3>
                    <p className="text-muted-foreground">In the Firebase console → Project Settings → “Your apps” → Web Icon, you will find a config snippet:</p>
                    <CodeBlock>{`const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
};`}</CodeBlock>
                </div>
                 <div>
                    <h3 className="font-semibold text-lg">✔️ Step 3 — Initialize Your Firebase App</h3>
                    <CodeBlock>{`import { initializeApp } from "firebase/app";

const app = initializeApp(firebaseConfig);
export default app;`}</CodeBlock>
                </div>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">4. Explore Firebase Services</h2>
            <p className="mt-4 text-muted-foreground">The services your app will use depend on your project's needs. The most popular services are:</p>
            <ul className="mt-4 grid md:grid-cols-2 gap-6">
                <li className="space-y-1">
                    <h4 className="font-semibold">🔐 Authentication</h4>
                    <p className="text-sm text-muted-foreground">Supports Google, Email/Password, Phone, GitHub, Facebook, Custom Providers, and more.</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">🗄️ Firestore Database</h4>
                    <p className="text-sm text-muted-foreground">A real-time, scalable NoSQL database. Provides features like real-time updates and client-side caching.</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">💾 Storage</h4>
                    <p className="text-sm text-muted-foreground">For storing images, documents, videos, and other binary assets.</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">🛠️ Cloud Functions</h4>
                    <p className="text-sm text-muted-foreground">A serverless backend that you can write with JavaScript/TypeScript.</p>
                </li>
                 <li className="space-y-1">
                    <h4 className="font-semibold">📊 Analytics</h4>
                    <p className="text-sm text-muted-foreground">Collects user behavior and performance analytics.</p>
                </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. Project Structure & Environment Setup</h2>
            <p className="mt-4 text-muted-foreground">When using the Firebase SDK, place the following in your `.env.local` file:</p>
            <CodeBlock>{`NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id`}</CodeBlock>
            <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">⚠️ Important: The API will not work without the `NEXT_PUBLIC_` prefix, as these keys are used on the frontend.</p>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. Learn More About Firebase</h2>
            <p className="mt-4 text-muted-foreground">The Firebase documentation will guide you from beginner to advanced levels.</p>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">7. Ready to Build?</h2>
            <p className="mt-4 text-muted-foreground">Once Firebase is set up, you can add an authentication flow, database reads/writes, secure API routes, real-time updates, Cloud Functions, and more.</p>
          </section>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
