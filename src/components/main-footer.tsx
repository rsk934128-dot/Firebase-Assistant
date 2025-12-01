
export function MainFooter() {
    return (
        <footer className="bg-card text-card-foreground border-t">
         <div className="container mx-auto px-6 md:px-12 lg:px-24 py-16">
        <div className="grid md:grid-cols-4 gap-10">
          <div>
            <h4 className="font-semibold mb-4">Stay Connected</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Check out the blog</li>
              <li>Find us on Reddit</li>
              <li>Follow on X</li>
              <li>YouTube</li>
              <li>Attend an event</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Contact support</li>
              <li>Stack Overflow</li>
              <li>Slack community</li>
              <li>Google group</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Firebase</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Developer Guides</li>
              <li>API Reference</li>
              <li>Samples</li>
              <li>GitHub</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">More</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Release notes</li>
              <li>Brand guidelines</li>
              <li>FAQs</li>
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
        </div>
        </div>
      </footer>
    )
}
