import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function SdkReferencePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">SDK Reference</h1>
            <p className="text-lg text-muted-foreground">
              Dive deep into the Firebase SDKs for Web, iOS, Android, and more. Learn how to install, configure, and use the core Firebase services across platforms with clear examples and best-practice patterns.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">📚 Overview</h2>
            <p className="mt-4 text-muted-foreground">
              Firebase provides official SDKs for multiple platforms to help developers integrate real-time apps quickly. This reference summarizes installation steps, initialization patterns, and common API usage for each supported platform:
            </p>
            <ul className="list-disc pl-5 mt-4 text-muted-foreground">
              <li>Web (JavaScript / TypeScript)</li>
              <li>iOS (Swift)</li>
              <li>Android (Kotlin/Java)</li>
              <li>Server SDKs (Node.js, Admin SDK)</li>
            </ul>
          </section>

          <section className='space-y-8'>
            <h2 className="text-3xl font-semibold border-b pb-2">🔥 Web SDK (JavaScript / TypeScript)</h2>
            <div>
                <h3 className="font-semibold text-lg">Installation</h3>
                <p className='mt-2 text-muted-foreground'>You can install Firebase for web using <strong>npm</strong> or <strong>CDN</strong>.</p>
                <h4 className='font-medium mt-4'>Using npm (recommended)</h4>
                <CodeBlock>{`npm install firebase`}</CodeBlock>
                <h4 className='font-medium mt-4'>Using CDN</h4>
                <CodeBlock>{`<script src="https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js"></script>
<script src="https://www.gstatic.com/firebasejs/11.0.0/firebase-auth.js"></script>
<script src="https://www.gstatic.com/firebasejs/11.0.0/firebase-firestore.js"></script>`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Initialization</h3>
                <CodeBlock>{`import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  appId: "..."
};

export const app = initializeApp(firebaseConfig);`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Common Web APIs</h3>
                <h4 className='font-medium mt-4'>Auth</h4>
                <CodeBlock>{`import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const auth = getAuth();
await signInWithEmailAndPassword(auth, email, password);`}</CodeBlock>
                 <h4 className='font-medium mt-4'>Firestore</h4>
                <CodeBlock>{`import { getFirestore, doc, getDoc } from "firebase/firestore";

const db = getFirestore();
const snap = await getDoc(doc(db, "users", userId));`}</CodeBlock>
                 <h4 className='font-medium mt-4'>Storage</h4>
                <CodeBlock>{`import { getStorage, uploadBytes, ref } from "firebase/storage";

const storage = getStorage();
await uploadBytes(ref(storage, \`files/\${file.name}\`), file);`}</CodeBlock>
            </div>
          </section>
          
           <section className='space-y-8'>
            <h2 className="text-3xl font-semibold border-b pb-2">📱 iOS SDK (Swift)</h2>
            <div>
                <h3 className="font-semibold text-lg">Installation</h3>
                <p className='mt-2 text-muted-foreground'>Add Firebase via <strong>Swift Package Manager</strong>:</p>
                <CodeBlock>{`https://github.com/firebase/firebase-ios-sdk`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Initialization</h3>
                 <p className='mt-2 text-muted-foreground'>In your \`AppDelegate.swift\`:</p>
                <CodeBlock>{`import Firebase

func application(
  _ application: UIApplication,
  didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
) -> Bool {
  FirebaseApp.configure()
  return true
}`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Common iOS APIs</h3>
                <h4 className='font-medium mt-4'>Auth</h4>
                <CodeBlock>{`Auth.auth().signIn(withEmail: email, password: password) { result, error in
   if let user = result?.user {
       print(user.uid)
   }
}`}</CodeBlock>
                 <h4 className='font-medium mt-4'>Firestore</h4>
                <CodeBlock>{`let db = Firestore.firestore()
db.collection("users").document("123").getDocument { document, error in
    if let data = document?.data() {
        print(data)
    }
}`}</CodeBlock>
            </div>
          </section>

          <section className='space-y-8'>
            <h2 className="text-3xl font-semibold border-b pb-2">🤖 Android SDK (Kotlin)</h2>
            <div>
                <h3 className="font-semibold text-lg">Installation</h3>
                <p className='mt-2 text-muted-foreground'>Add Firebase using <strong>Gradle</strong>:</p>
                <h4 className='font-medium mt-4'>Project-level \`build.gradle\`</h4>
                <CodeBlock>{`buildscript {
  dependencies {
    classpath 'com.google.gms:google-services:4.4.0'
  }
}`}</CodeBlock>
                <h4 className='font-medium mt-4'>App-level \`build.gradle\`</h4>
                <CodeBlock>{`plugins {
  id 'com.google.gms.google-services'
}

dependencies {
  implementation platform('com.google.firebase:firebase-bom:33.0.0')
  implementation 'com.google.firebase:firebase-auth'
  implementation 'com.google.firebase:firebase-firestore'
}`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Initialization</h3>
                 <p className='mt-2 text-muted-foreground'>Firebase initializes automatically. To get an instance:</p>
                <CodeBlock>{`val auth = FirebaseAuth.getInstance()
val db = FirebaseFirestore.getInstance()`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Common Android APIs</h3>
                <h4 className='font-medium mt-4'>Auth</h4>
                <CodeBlock>{`auth.signInWithEmailAndPassword(email, password)
    .addOnSuccessListener { user -> }`}</CodeBlock>
                 <h4 className='font-medium mt-4'>Firestore</h4>
                <CodeBlock>{`db.collection("users").document("123")
    .get()
    .addOnSuccessListener { document ->
        Log.d("Data", document.data.toString())
    }`}</CodeBlock>
            </div>
          </section>

          <section className='space-y-8'>
            <h2 className="text-3xl font-semibold border-b pb-2">🖥️ Server SDKs</h2>
            <div>
                <h3 className="font-semibold text-lg">Node.js Admin SDK</h3>
                <p className='mt-2 text-muted-foreground'>Used for privileged access: generating tokens, verifying sessions, handling Firestore with admin rights.</p>
                <h4 className='font-medium mt-4'>Installation</h4>
                <CodeBlock>{`npm install firebase-admin`}</CodeBlock>
                <h4 className='font-medium mt-4'>Initialization</h4>
                <CodeBlock>{`import admin from "firebase-admin";

admin.initializeApp({
  credential: admin.credential.applicationDefault(),
});`}</CodeBlock>
            </div>
             <div>
                <h3 className="font-semibold text-lg">Common APIs</h3>
                <h4 className='font-medium mt-4'>Verify ID Token</h4>
                <CodeBlock>{`const decoded = await admin.auth().verifyIdToken(idToken);`}</CodeBlock>
                 <h4 className='font-medium mt-4'>Firestore (Admin)</h4>
                <CodeBlock>{`await admin.firestore().collection("users").doc(id).set({ name: "Farid" });`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">🌐 Additional SDKs</h2>
             <Table className="mt-4">
              <TableHeader>
                <TableRow>
                  <TableHead>SDK</TableHead>
                  <TableHead>Description</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Firebase C++ SDK</TableCell>
                  <TableCell>For game engines & embedded devices</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Unity SDK</TableCell>
                  <TableCell>For cross-platform games</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>FlutterFire</TableCell>
                  <TableCell>Official Flutter Firebase bindings</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Admin SDKs (Python, Go, Java, C#)</TableCell>
                  <TableCell>Backend-only privileged operations</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">📄 Best Practices</h2>
            <ul className="list-disc pl-5 mt-4 text-muted-foreground space-y-2">
                <li><strong>Use environment variables:</strong> Never expose admin credentials in front-end code.</li>
                <li><strong>Use Firebase Emulator Suite:</strong> Develop locally with no cost.</li>
                <li><strong>Keep SDK versions updated:</strong> Use Firebase BoM (Android) / npm (Web) to stay aligned.</li>
                <li><strong>Avoid unnecessary imports:</strong> Cherry-pick imports for faster bundle size.</li>
            </ul>
          </section>

        </div>
      </main>
      <MainFooter />
    </div>
  );
}
