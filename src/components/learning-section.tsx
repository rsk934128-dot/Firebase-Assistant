
import Link from 'next/link';

export function LearningSection() {
  return (
    <section>
      <h2 className="text-3xl font-bold">Documentation and Learning Content</h2>
      <p className="mt-3 text-muted-foreground max-w-2xl">
        Whether you learn by reading or by doing, Firebase offers many resources to become
        skillful with its products.
      </p>

      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Guides</h3>
          <p className="mt-2 text-muted-foreground">
            High-level overviews + step-by-step workflows.
          </p>
          <Link href="#" className="mt-4 inline-block text-primary hover:underline">
            Find Guides →
          </Link>
        </div>

        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Codelabs</h3>
          <p className="mt-2 text-muted-foreground">
            Hands-on tutorials to build working apps.
          </p>
          <Link href="#" className="mt-4 inline-block text-primary hover:underline">
            Start a Codelab →
          </Link>
        </div>

        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Reference Docs</h3>
          <p className="mt-2 text-muted-foreground">
            Complete documentation for SDKs & APIs.
          </p>
          <Link href="#" className="mt-4 inline-block text-primary hover:underline">
            View Reference →
          </Link>
        </div>

        <div className="p-6 bg-background border rounded-xl shadow-sm">
          <h3 className="text-xl font-semibold">Quickstarts & Samples</h3>
          <p className="mt-2 text-muted-foreground">
            Fully working example apps & templates.
          </p>
          <Link href="#" className="mt-4 inline-block text-primary hover:underline">
            Explore Samples →
          </Link>
        </div>
      </div>
    </section>
  );
}
