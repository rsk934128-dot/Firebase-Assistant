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
              Firebase হলো Google-এর একটি ডেভেলপার প্ল্যাটফর্ম যা Authentication, Database, Storage, Hosting, Cloud Functions, Analytics সহ অ্যাপ তৈরির জন্য প্রয়োজনীয় একাধিক সার্ভিস একসাথে প্রদান করে।
            </p>
            <p className="mt-2 text-muted-foreground">
              Firebase ব্যবহার করলে আপনি ব্যাকএন্ড ইনফ্রাস্ট্রাকচার নিয়ে চিন্তা না করে অ্যাপের ফিচার ডেভেলপমেন্টে ফোকাস করতে পারেন।
            </p>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Create or Access Your Firebase Project</h2>
            <p className="mt-4 text-muted-foreground">Firebase ব্যবহার শুরু করতে প্রথমে একটি প্রজেক্ট তৈরি করতে হবে।</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">✔️ Step 1 — Go to Firebase Console</h3>
                <p>Firebase Console: <Link href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">https://console.firebase.google.com</Link></p>
                <h3 className="font-semibold text-lg">✔️ Step 2 — Create a New Project</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>“Add project” → Project name দিন</li>
                    <li>Google Analytics চাইলে Enable/Disable করুন</li>
                    <li>Create চাপুন</li>
                </ul>
                <h3 className="font-semibold text-lg">✔️ Step 3 — Project Dashboard</h3>
                <p className="text-muted-foreground">আপনার Project Overview ড্যাশবোর্ড থেকেই সমস্ত Firebase সার্ভিস ম্যানেজ করতে পারবেন।</p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Add Firebase to Your Web App</h2>
            <p className="mt-4 text-muted-foreground">আপনি যদি Web / Next.js / React অ্যাপ ব্যবহার করেন:</p>
            <div className="mt-4 space-y-4">
                <div>
                    <h3 className="font-semibold text-lg">✔️ Step 1 — Install Firebase SDK</h3>
                    <CodeBlock>{`npm install firebase`}</CodeBlock>
                </div>
                <div>
                    <h3 className="font-semibold text-lg">✔️ Step 2 — Add Firebase Config</h3>
                    <p className="text-muted-foreground">Firebase console → Project Settings → “Your apps” → Web Icon → এখানে আপনি একটি config snippet পাবেন:</p>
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
            <p className="mt-4 text-muted-foreground">আপনার অ্যাপ কোন সার্ভিস ব্যবহার করবে তা নির্ভর করছে প্রজেক্টের প্রয়োজনের ওপর। সবচেয়ে জনপ্রিয় সার্ভিসগুলো হলো:</p>
            <ul className="mt-4 grid md:grid-cols-2 gap-6">
                <li className="space-y-1">
                    <h4 className="font-semibold">🔐 Authentication</h4>
                    <p className="text-sm text-muted-foreground">Google, Email/Password, Phone, GitHub, Facebook, Custom Providers ইত্যাদি সাপোর্ট করে।</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">🗄️ Firestore Database</h4>
                    <p className="text-sm text-muted-foreground">রিয়েলটাইম, স্কেলেবল NoSQL ডাটাবেস। অ্যাপে রিয়েলটাইম আপডেট, ক্লায়েন্ট সাইড ক্যাশিং ইত্যাদি সুবিধা পাওয়া যায়।</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">💾 Storage</h4>
                    <p className="text-sm text-muted-foreground">চিত্র, ডকুমেন্ট, ভিডিও বা অন্যান্য Binary asset সংরক্ষণের জন্য।</p>
                </li>
                <li className="space-y-1">
                    <h4 className="font-semibold">🛠️ Cloud Functions</h4>
                    <p className="text-sm text-muted-foreground">Serverless ব্যাকএন্ড যা JavaScript/TypeScript দিয়ে লেখা যায়।</p>
                </li>
                 <li className="space-y-1">
                    <h4 className="font-semibold">📊 Analytics</h4>
                    <p className="text-sm text-muted-foreground">User behavior ও performance analytics সংগ্রহ করে।</p>
                </li>
            </ul>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. Project Structure & Environment Setup</h2>
            <p className="mt-4 text-muted-foreground">Firebase SDK ব্যবহার করার সময় `.env.local` ফাইলে রাখুন:</p>
            <CodeBlock>{`NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-auth-domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
NEXT_PUBLIC_FIREBASE_APP_ID=your-app-id`}</CodeBlock>
            <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">⚠️ গুরুত্বপূর্ণ: `NEXT_PUBLIC_` ছাড়া API কাজ করবে না, কারণ এই keys ফ্রন্টএন্ডে ব্যবহার হয়।</p>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. Learn More About Firebase</h2>
            <p className="mt-4 text-muted-foreground">Firebase documentation আপনাকে শুরু থেকে এডভান্স লেভেল পর্যন্ত সাহায্য করবে।</p>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">7. Ready to Build?</h2>
            <p className="mt-4 text-muted-foreground">Firebase সেটআপ হয়ে গেলে আপনি Authentication flow, Database reads/writes, Secure API routes, Realtime updates, Cloud Functions ইত্যাদি যোগ করতে পারবেন।</p>
          </section>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}