
import Link from 'next/link';

export function ExploreProductsSection() {
  return (
    <section className="bg-muted -mx-4 px-6 md:px-12 lg:px-24 py-16">
        <div className="container mx-auto">
      <h2 className="text-3xl font-bold">Explore Firebase Products</h2>

      {/* AI Section */}
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        <div className='lg:col-span-1'>
          <h3 className="text-2xl font-semibold mb-2">Products to help you harness AI</h3>
          <p className="text-muted-foreground">
            Use Firebase and Gemini together to make development faster, easier, and better.
          </p>

          <ul className="mt-4 space-y-2">
            <li>• Access agentive tools through MCP server or Gemini CLI</li>
            <li>• Get AI-powered assistance in Firebase Console</li>
            <li>• Build AI-powered experiences using APIs and SDKs</li>
            <li>• Access Gemini models from your apps</li>
          </ul>

          <Link
            href="#"
            className="inline-block mt-4 text-primary font-medium hover:underline"
          >
            Learn more →
          </Link>
        </div>

        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Products to help you BUILD your app</h3>
          <p className="mt-2 text-muted-foreground">
            Build and deploy your Firebase-powered application with speed and confidence.
          </p>
        </div>

        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Products to help you RUN your app</h3>
          <p className="mt-2 text-muted-foreground">
            Launch, monitor, and iterate confidently with Firebase tools.
          </p>
        </div>
      </div>
      </div>
    </section>
  );
}
