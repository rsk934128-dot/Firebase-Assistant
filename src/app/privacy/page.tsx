
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  const lastUpdated = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content" className="px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto space-y-10">
          <header className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">Privacy Policy</h1>
            <p className="text-lg text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
             <p className="pt-4 text-muted-foreground">
              Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your information when you use our website, products, and services. By accessing or using our platform, you agree to the practices described in this policy.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">1. Information We Collect</h2>
            
            <div>
                <h3 className="text-xl font-semibold">1.1 Information You Provide</h3>
                <p className="mt-2 text-muted-foreground">We may collect personal and account-related information, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Profile details</li>
                    <li>Uploaded documents or media</li>
                    <li>Feedback, messages, or support inquiries</li>
                </ul>
            </div>

            <div>
                <h3 className="text-xl font-semibold">1.2 Automatically Collected Information</h3>
                <p className="mt-2 text-muted-foreground">When you use our app, we automatically collect:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Device information (browser, operating system, IP address)</li>
                    <li>Log data (pages visited, timestamps, errors)</li>
                    <li>Usage analytics (interactions, feature usage, click events)</li>
                    <li>Cookies and similar technologies</li>
                </ul>
            </div>

            <div>
                <h3 className="text-xl font-semibold">1.3 Third-Party Integrations</h3>
                <p className="mt-2 text-muted-foreground">If you connect third-party services (e.g., Google, GitHub, Firebase Authentication), we may receive data such as:</p>
                 <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Account identifiers</li>
                    <li>Email address</li>
                    <li>Public profile information</li>
                </ul>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">2. How We Use Your Information</h2>
            <p className="mt-2 text-muted-foreground">We use collected information to:</p>
             <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Provide, operate, and improve our services</li>
                <li>Personalize your experience</li>
                <li>Authenticate users and secure your account</li>
                <li>Store and manage your data (e.g., Firestore, Storage)</li>
                <li>Analyze usage patterns to improve features</li>
                <li>Detect and prevent fraud or abuse</li>
                <li>Communicate updates, security alerts, and support messages</li>
                <li>Train or enhance AI-powered features where permitted</li>
            </ul>
             <p className="mt-2 font-semibold">We never sell personal information.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">3. How We Share Your Information</h2>
             <p className="mt-2 text-muted-foreground">We may share your data with:</p>
            <div>
                <h3 className="text-xl font-semibold">3.1 Service Providers</h3>
                <p className="mt-2 text-muted-foreground">Trusted third-party services that help us operate our platform, including:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Firebase (Auth, Firestore, Storage, Analytics)</li>
                    <li>Google Cloud</li>
                    <li>Payment processors</li>
                    <li>Error monitoring providers (e.g., Sentry)</li>
                    <li>Communication tools (email & notification providers)</li>
                </ul>
                 <p className="mt-2 text-muted-foreground">These providers only access data necessary to perform their services.</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold">3.2 Legal Requirements</h3>
                <p className="mt-2 text-muted-foreground">We may disclose information if required to:</p>
                 <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Comply with applicable laws</li>
                    <li>Respond to lawful requests or legal processes</li>
                    <li>Protect the rights and safety of users or our organization</li>
                </ul>
            </div>
             <p className="mt-2 font-semibold">We do not share data with advertisers or unrelated third parties.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">4. Data Storage & Security</h2>
            <p className="mt-2 text-muted-foreground">We take strong measures to protect your data:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>All traffic is encrypted (HTTPS/TLS)</li>
                <li>Access is restricted by authentication and role-based controls</li>
                <li>Firestore security rules and Storage rules are enforced</li>
                <li>Regular audits, backups, and monitoring</li>
                <li>Industry-standard server protections and encrypted storage</li>
            </ul>
            <p className="mt-2 text-muted-foreground">Despite our efforts, no system is fully secure. We encourage using strong passwords and enabling 2FA where available.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">5. Your Rights & Choices</h2>
            <p className="mt-2 text-muted-foreground">Depending on your region, you may have the right to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Access a copy of your data</li>
                <li>Update or correct your information</li>
                <li>Request deletion of your data</li>
                <li>Restrict or object to data processing</li>
                <li>Export your data (data portability)</li>
            </ul>
            <p className="mt-2 text-muted-foreground">To exercise these rights, contact us at <Link href="mailto:support@example.com" className="text-primary underline">support@example.com</Link>.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">6. Cookies & Tracking Technologies</h2>
            <p className="mt-2 text-muted-foreground">We use cookies to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Maintain user sessions</li>
                <li>Improve performance and analytics</li>
                <li>Personalize experience</li>
                <li>Measure feature usage</li>
            </ul>
            <p className="mt-2 text-muted-foreground">You can manage cookies through your browser settings.</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">7. Data Retention</h2>
            <p className="mt-2 text-muted-foreground">We retain data only as long as:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Your account remains active</li>
                <li>Needed for product functionality</li>
                <li>Required by law or compliance</li>
                <li>Necessary to resolve disputes or enforce agreements</li>
            </ul>
            <p className="mt-2 text-muted-foreground">When your data is no longer needed, we securely delete or anonymize it.</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">8. Children's Privacy</h2>
            <p className="mt-2 text-muted-foreground">Our services are <span className="font-semibold">not intended for children under 13</span> (or equivalent age in your region). We do not knowingly collect data from children. If you believe we have done so, contact us immediately.</p>
          </section>
          
           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">9. International Data Transfers</h2>
            <p className="mt-2 text-muted-foreground">We may process data on servers located in multiple regions (e.g., US, EU, Asia). We follow applicable legal frameworks to ensure safe data transfer and compliance (GDPR, regional requirements).</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">10. Changes to This Privacy Policy</h2>
            <p className="mt-2 text-muted-foreground">We may update this Privacy Policy as our product grows. If we make significant changes, we will notify you via email, banner, or in-app message. The updated version will include a new “Last Updated” date at the top.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">11. Contact Us</h2>
            <p className="mt-2 text-muted-foreground">If you have questions or requests regarding your privacy, contact us at:</p>
             <ul className="list-none mt-2 space-y-1 text-muted-foreground">
                <li>📧 <Link href="mailto:support@example.com" className="text-primary underline">support@example.com</Link></li>
                <li>🌐 <Link href="https://example.com" className="text-primary underline">https://example.com</Link></li>
            </ul>
          </section>
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
