import Header from '@/components/header';
import MainFooter from '@/components/main-footer';
import ChatInterface from '@/components/chat-interface';

export default function ChatPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main id="main-content" className="flex-grow px-6 md:px-12 lg:px-24 py-12">
        <div className="max-w-4xl mx-auto">
          <header className="space-y-2 mb-8 text-center">
            <h1 className="text-4xl font-bold tracking-tight">AI Chat Assistant</h1>
            <p className="text-lg text-muted-foreground">
              Ask me anything about Firebase! I can help with code, concepts, and best practices.
            </p>
          </header>
          <ChatInterface />
        </div>
      </main>
      <MainFooter />
    </div>
  );
}
