import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function BuildPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Build</h1>
            <p className="text-lg text-muted-foreground">
              Harness the power of Firebase to build secure, scalable, and production-ready apps using Authentication, Firestore, Cloud Storage, and more.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">1. Firebase Authentication</h2>
            <p className="mt-4 text-muted-foreground">
             Firebase Authentication offers secure and easy-to-integrate user management for web and mobile apps. এটি ব্যবহার করলে আপনি শক্তিশালী অথেনটিকেশন সিস্টেম তৈরি করতে পারবেন, কম কোডে এবং কম ঝামেলায়।
            </p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Email/Password Sign-In</li>
                    <li>Social Login (Google, GitHub, Facebook, Apple, etc.)</li>
                    <li>Phone Authentication</li>
                    <li>Multi-Factor Authentication (MFA)</li>
                    <li>Anonymous Sign-In</li>
                    <li>Token-based custom authentication</li>
                </ul>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Initialize & Use Auth</h3>
                <CodeBlock>{`import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import app from "@/lib/firebase";

const auth = getAuth(app);

signInWithEmailAndPassword(auth, "user@example.com", "password123");`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Cloud Firestore</h2>
            <p className="mt-4 text-muted-foreground">Firestore হলো Google-এর রিয়েলটাইম, সার্ভারলেস NoSQL ডাটাবেস, যেখানে structured document ভিত্তিক ডাটা সংরক্ষণ করা হয়।</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Why Firestore?</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Real-Time Updates</li>
                    <li>Offline Sync</li>
                    <li>Flexible Hierarchical Data Model</li>
                    <li>Scales Automatically</li>
                    <li>Strong Security Rules</li>
                </ul>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Read & Write Data</h3>
                <CodeBlock>{`import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";
import app from "@/lib/firebase";

const db = getFirestore(app);

// Write
await setDoc(doc(db, "users/user123"), { name: "Alice", age: 22 });

// Read
const snap = await getDoc(doc(db, "users/user123"));
console.log(snap.data());`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Cloud Storage</h2>
            <p className="mt-4 text-muted-foreground">Cloud Storage for Firebase allows you to securely upload and serve user-generated content like images, videos, documents, and more।</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Why Cloud Storage?</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Designed for petabyte-scale storage</li>
                    <li>Secure by Firebase Auth</li>
                    <li>Fast uploads & downloads</li>
                    <li>Auto-scaled infrastructure</li>
                </ul>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Upload File</h3>
                <CodeBlock>{`import { getStorage, ref, uploadBytes } from "firebase/storage";
import app from "@/lib/firebase";

const storage = getStorage(app);

const fileRef = ref(storage, "uploads/profile.jpg");
await uploadBytes(fileRef, fileBlob);`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">4. Serverless Logic with Cloud Functions</h2>
             <p className="mt-4 text-muted-foreground">Cloud Functions আপনাকে serverless backend দেয়। আপনি TypeScript/Node.js দিয়ে logic লিখে deploy করতে পারবেন।</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Use Cases</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Sending welcome emails</li>
                    <li>Cleaning stale data</li>
                    <li>Stripe webhook handling</li>
                    <li>Firestore triggers</li>
                    <li>Image processing</li>
                </ul>
            </div>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. Protect Your App with Firebase Security Rules</h2>
            <p className="mt-4 text-muted-foreground">Every database and storage request goes through Firebase’s rule engine.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Security layers include</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Authentication checks</li>
                    <li>Custom claims & role-based access</li>
                    <li>Field-level access policies</li>
                    <li>Realtime and Firestore rules</li>
                </ul>
                 <p className="mt-2">🔥 আপনি চাইলে আমি <strong>Production-ready Security Rules template</strong> সরাসরি আপনার প্রজেক্ট অনুযায়ী লিখে দিতে পারি।</p>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. Local Development with Emulator Suite</h2>
            <p className="mt-4 text-muted-foreground">Firebase Emulator Suite দিয়ে আপনি Firestore, Auth, Functions, Hosting সহ সব কিছু লোকালি রান করতে পারবেন।</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Fast local iteration</li>
                    <li>Full-featured Auth emulator</li>
                    <li>Firestore/Database emulation</li>
                    <li>Function logs and inspection</li>
                </ul>
            </div>
          </section>

           <section>
            <h2 className="text-3xl font-semibold border-b pb-2">7. Build Faster With Firebase Extensions</h2>
            <p className="mt-4 text-muted-foreground">Ready-made solutions you can drop into your app:</p>
            <ul className="list-disc pl-5 text-muted-foreground">
                <li>Image resizing</li>
                <li>SendGrid email trigger</li>
                <li>Stripe payments</li>
                <li>Translate text</li>
                <li>Trigger on Firestore writes</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">Ready to Build?</h2>
            <p className="mt-4 text-muted-foreground">Firebase gives you all the tools you need to transform an idea into a production-ready app — without managing servers.</p>
          </section>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
