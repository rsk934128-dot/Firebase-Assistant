
import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import Link from 'next/link';

export default function TermsOfServicePage() {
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
            <h1 className="text-4xl font-bold tracking-tight">Terms of Service</h1>
            <p className="text-lg text-muted-foreground">
              Last updated: {lastUpdated}
            </p>
             <p className="pt-4 text-muted-foreground">
              These Terms of Service (“Terms”) govern your access to and use of our website, applications, and services (“Services”). By using our Services, you agree to be bound by these Terms. If you do not agree, please discontinue use immediately.
            </p>
          </header>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">1. Acceptance of Terms</h2>
            <p className="mt-2 text-muted-foreground">By accessing or using the Services, you acknowledge that:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
              <li>You are at least 13 years old (or the minimum required age in your region).</li>
              <li>You have read, understood, and agreed to these Terms.</li>
              <li>If you are using the Services on behalf of an organization, you represent that you have authority to accept these Terms on their behalf.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">2. Your Account</h2>
            <div>
              <h3 className="text-xl font-semibold">2.1 Account Responsibilities</h3>
              <p className="mt-2 text-muted-foreground">You are responsible for:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                  <li>Maintaining the confidentiality of your account and credentials</li>
                  <li>Ensuring your account activity complies with these Terms</li>
                  <li>Providing accurate and up-to-date information</li>
              </ul>
              <p className="mt-2 text-muted-foreground">You must not share your login credentials or allow unauthorized access.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold">2.2 Account Termination</h3>
              <p className="mt-2 text-muted-foreground">We may suspend or terminate accounts that:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                  <li>Violate these Terms</li>
                  <li>Engage in fraudulent, abusive, or harmful behavior</li>
                  <li>Pose security risks</li>
                  <li>Remain inactive for extended periods</li>
              </ul>
              <p className="mt-2 text-muted-foreground">You may request account deletion at any time.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">3. Acceptable Use</h2>
            <p className="mt-2 text-muted-foreground">You agree not to:</p>
             <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Use the Services for illegal or unauthorized activities</li>
                <li>Interfere with or disrupt service operations</li>
                <li>Attempt to gain unauthorized access to systems, data, or accounts</li>
                <li>Reverse-engineer, decompile, or disassemble the software</li>
                <li>Upload harmful content (malware, viruses, scripts)</li>
                <li>Abuse or exceed quotas, rate limits, or usage restrictions</li>
            </ul>
             <p className="mt-2 text-muted-foreground">We reserve the right to enforce usage limits and take action against misuse.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">4. User Content</h2>
            <div>
                <h3 className="text-xl font-semibold">4.1 Ownership</h3>
                <p className="mt-2 text-muted-foreground">You retain ownership of content you create, upload, or store using our Services (“User Content”).</p>
            </div>
            <div>
                <h3 className="text-xl font-semibold">4.2 License to Us</h3>
                <p className="mt-2 text-muted-foreground">By using the Services, you grant us a non-exclusive, worldwide, royalty-free license to:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Process your User Content</li>
                    <li>Display it within the product</li>
                    <li>Store it for operational purposes</li>
                    <li>Provide necessary functionality (e.g., syncing, backups, AI features)</li>
                </ul>
                <p className="mt-2 font-semibold">We do not sell or commercially exploit your content.</p>
            </div>
             <div>
                <h3 className="text-xl font-semibold">4.3 Prohibited Content</h3>
                <p className="mt-2 text-muted-foreground">You must not upload or share content that is:</p>
                <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                    <li>Illegal or infringing</li>
                    <li>Abusive, harmful, or violent</li>
                    <li>Sexual content involving minors</li>
                    <li>Spam or unwanted promotional material</li>
                </ul>
                <p className="mt-2 text-muted-foreground">We may remove content that violates these guidelines.</p>
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">5. Intellectual Property</h2>
            <p className="mt-2 text-muted-foreground">All intellectual property — including trademarks, logos, branding, documentation, UI components, and code — is owned by us unless otherwise stated.</p>
            <p className="mt-2 text-muted-foreground">You may not:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Copy, distribute, or modify the platform</li>
                <li>Remove copyright or branding</li>
                <li>Create derivative works without permission</li>
            </ul>
            <p className="mt-2 text-muted-foreground">You are granted a limited, non-exclusive license to use the Services as provided.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">6. Third-Party Services</h2>
            <p className="mt-2 text-muted-foreground">Our Services may integrate third-party tools such as:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Firebase (Authentication, Firestore, Storage, Cloud Functions)</li>
                <li>Google Cloud</li>
                <li>Payment processors</li>
                <li>Analytics providers</li>
            </ul>
            <p className="mt-2 text-muted-foreground">We are not responsible for:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Third-party security incidents</li>
                <li>Their terms or privacy practices</li>
                <li>Errors arising from third-party integrations</li>
            </ul>
            <p className="mt-2 text-muted-foreground">Use of third-party services is at your own risk.</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">7. Service Availability</h2>
            <p className="mt-2 text-muted-foreground">We aim to keep the Services available, performant, and reliable, but we do not guarantee:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Continuous uptime</li>
                <li>Error-free performance</li>
                <li>Data permanence</li>
                <li>Compatibility with all devices or browsers</li>
            </ul>
            <p className="mt-2 text-muted-foreground">We may modify, update, suspend, or discontinue parts of the Services at any time.</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">8. AI Features</h2>
            <p className="mt-2 text-muted-foreground">If the Service includes AI tools or automation:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Outputs are generated algorithmically</li>
                <li>You are responsible for verifying generated content</li>
                <li>We are not liable for inaccuracies, omissions, or misuse</li>
                <li>You must not use AI features to generate harmful or illegal content</li>
            </ul>
          </section>
          
           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">9. Limitation of Liability</h2>
            <p className="mt-2 text-muted-foreground">To the fullest extent permitted by law:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>We are not liable for indirect, incidental, or consequential damages</li>
                <li>We do not guarantee the accuracy or reliability of the Services</li>
                <li>Your use of the platform is at your own risk</li>
            </ul>
            <p className="mt-2 text-muted-foreground">Maximum liability for any claim will not exceed the amount paid (if any) for the Services in the previous 12 months.</p>
          </section>

           <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">10. Indemnification</h2>
            <p className="mt-2 text-muted-foreground">You agree to indemnify and hold us harmless from any claims, losses, damages, and legal fees arising from:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Your use of the Services</li>
                <li>Your violation of these Terms</li>
                <li>Your User Content</li>
                <li>Your misuse of account or integrations</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">11. Changes to the Terms</h2>
            <p className="mt-2 text-muted-foreground">We may update these Terms at any time. Significant changes will be communicated via:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Email notifications</li>
                <li>In-app messages</li>
                <li>A revised “Last Updated” date above</li>
            </ul>
            <p className="mt-2 text-muted-foreground">Continued use of the Services indicates acceptance of updated Terms.</p>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">12. Governing Law</h2>
            <p className="mt-2 text-muted-foreground">These Terms are governed by the laws of your country, without regard to conflict-of-laws principles.</p>
             <p className="mt-2 text-muted-foreground">Disputes will be resolved through:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1 text-muted-foreground">
                <li>Good-faith negotiation</li>
                <li>If necessary, binding arbitration or local courts (based on your chosen jurisdiction)</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-3xl font-semibold border-b pb-2">13. Contact Us</h2>
            <p className="mt-2 text-muted-foreground">For questions about these Terms, contact us at:</p>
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
