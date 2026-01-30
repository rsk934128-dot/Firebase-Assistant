
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';

const CodeBlock = ({ children }: { children: React.ReactNode }) => (
  <pre className="mt-2 p-4 bg-muted rounded-lg whitespace-pre-wrap text-sm overflow-x-auto">
    <code>{children}</code>
  </pre>
);

export default function AIPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">AI</h1>
            <p className="text-lg text-muted-foreground">
              Integrate the power of Gemini into your applications using Firebase Genkit, Vertex AI, and ready-made AI extensions. Build intelligent, context-aware, production-ready experiences with minimal setup.
            </p>
          </header>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">1. Firebase Genkit (The Future of App-Integrated AI)</h2>
            <p className="mt-4 text-muted-foreground">
              Genkit is an open-source framework that provides a simple, secure, and developer-friendly solution for using Gemini and other models in your app.
            </p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Key Features</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>First-class Gemini integration</li>
                    <li>Clean, workflow-based AI development</li>
                    <li>Built-in safety and observability</li>
                    <li>Supports server, edge, and hybrid workloads</li>
                    <li>Extensible with plugins</li>
                </ul>
            </div>
             <div className="mt-4">
                <h3 className="font-semibold text-lg">Example: Basic Text Generation</h3>
                <CodeBlock>{`import { genkit } from "genkit";
import { gemini } from "@genkit-ai/gemini";

const ai = genkit({ model: gemini("gemini-1.5-flash") });

const result = await ai.generate("Explain Firebase in one sentence.");
console.log(result.output);`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">2. Gemini API (Direct Model Access)</h2>
            <p className="mt-4 text-muted-foreground">The Gemini API allows you to use Google's latest multimodal models—capable of processing text, image, video, and audio all at once.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">What You Can Build</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Conversational assistants</li>
                    <li>Code generation tools</li>
                    <li>Document analyzers</li>
                    <li>Image understanding</li>
                    <li>Data extraction systems</li>
                </ul>
            </div>
            <div className="mt-4">
                <h3 className="font-semibold text-lg">Example (Server-Side Call)</h3>
                <CodeBlock>{`import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

const response = await model.generateContent("Summarize this text...");
console.log(response.text());`}</CodeBlock>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">3. Firebase AI Extensions</h2>
            <p className="mt-4 text-muted-foreground">Ready-to-use AI capabilities without writing full backend logic.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Popular Extensions</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>✨ Generate Text with Gemini</li>
                  <li>🧠 Content Moderation</li>
                  <li>🔍 Semantic Search with Embeddings</li>
                  <li>📝 Text Translation</li>
                  <li>📄 Document QA + Extraction</li>
                </ul>
            </div>
             <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Benefits</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Zero server maintenance</li>
                    <li>Auto-scaling</li>
                    <li>Built-in security</li>
                    <li>Production-ready</li>
                </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">4. On-Device AI (Gemini Nano via Android AICore)</h2>
             <p className="mt-4 text-muted-foreground">Gemini Nano allows you to perform offline, secure, and low-latency AI inference directly on Android devices.</p>
            <div className="mt-4 space-y-2">
                <h3 className="font-semibold text-lg">Use Cases</h3>
                <ul className="list-disc pl-5 text-muted-foreground">
                    <li>Smart replies</li>
                    <li>Image classification</li>
                    <li>Personalization</li>
                    <li>On-device summarization</li>
                </ul>
            </div>
          </section>
          
          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">5. Recommended AI Architecture with Firebase</h2>
            <CodeBlock>{`[ Client App ]
     ↓
[ Cloud Functions / Next.js API ]
     ↓
[ Gemini API or Genkit Workflows ]
     ↓
[ Firestore / Storage / Realtime DB ]`}</CodeBlock>
            <div className="mt-4 space-y-2">
              <h3 className="font-semibold text-lg">Why this works well:</h3>
              <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Strong security</li>
                  <li>Stable server-side inference</li>
                  <li>Full auditability</li>
                  <li>Fast caching & persistence</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="text-3xl font-semibold border-b pb-2">6. AI + Firebase: What You Can Build Today</h2>
            <ul className="mt-4 list-disc pl-5 text-muted-foreground">
              <li>AI-powered code snippet generator</li>
              <li>Chatbots grounded on Firestore data</li>
              <li>AI search for app content</li>
              <li>Smart onboarding & personalization</li>
              <li>AI-driven notifications with FCM</li>
              <li>Multimodal document scanning</li>
            </ul>
          </section>

        </div>
      </main>
      <MainFooter />
    </div>
  );
}
