'use client';

import { Card, CardHeader, CardTitle, CardContent } from './ui/card';

export default function LearningSection() {
  return (
    <section className="px-6 md:px-12 lg:px-24 py-16">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold">Documentation and Learning Content</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Whether you learn by reading or by doing, Firebase offers many resources to become skillful with its products.
        </p>

        <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader><CardTitle className="text-xl">Guides</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">High-level overviews + step-by-step workflows.</p></CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-xl">Codelabs</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">Hands-on tutorials to build working apps.</p></CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-xl">Reference Docs</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">Complete documentation for SDKs & APIs.</p></CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-xl">Quickstarts & Samples</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted-foreground">Fully working example apps & templates.</p></CardContent>
          </Card>

        </div>
      </div>
    </section>
  );
}
