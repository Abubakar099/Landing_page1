'use client';

import { MoreVertical } from 'lucide-react';

export function ChatPreviewSection() {
  return (
    <section id="solution" className="py-20 bg-gradient-to-b from-muted to-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: App Interface Preview */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden border border-border">
              {/* Sidebar */}
              <div className="flex">
                <div className="w-56 bg-foreground/5 border-r border-border p-4 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-primary rounded-full" />
                    <span className="font-semibold text-foreground">ConvoAI</span>
                  </div>

                  <input
                    type="text"
                    placeholder="Search Chats"
                    className="w-full bg-white border border-border rounded px-3 py-2 text-sm"
                  />

                  <nav className="space-y-2">
                    {['Explore', 'Library', 'History'].map((item) => (
                      <div
                        key={item}
                        className="px-3 py-2 hover:bg-muted rounded text-sm text-foreground/60 cursor-pointer"
                      >
                        {item}
                      </div>
                    ))}
                  </nav>

                  <div className="pt-4 border-t border-border">
                    <h3 className="text-xs font-semibold text-foreground/60 uppercase mb-2">
                      Recent Chats
                    </h3>
                    <div className="text-sm text-foreground/50">AI Chatbot Platform</div>
                  </div>
                </div>

                {/* Main Chat Area */}
                <div className="flex-1 flex flex-col">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-primary to-secondary p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                          A
                        </div>
                      </div>
                      <div>
                        <h2 className="font-semibold text-white text-sm">Sarah Johnson</h2>
                        <p className="text-white/70 text-xs">sarah.j@company.com</p>
                      </div>
                    </div>
                    <button className="text-white/70 hover:text-white">
                      <MoreVertical size={18} />
                    </button>
                  </div>

                  {/* Chat Messages */}
                  <div className="flex-1 p-6 space-y-4 overflow-y-auto bg-background">
                    <div className="flex justify-start">
                      <div className="max-w-xs bg-white border border-border rounded-lg p-3 text-sm">
                        How can I help you today?
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="max-w-xs bg-accent text-white rounded-lg p-3 text-sm">
                        I need help setting up the chatbot
                      </div>
                    </div>
                    <div className="flex justify-start space-y-2">
                      <div className="max-w-xs bg-white border border-border rounded-lg p-3 text-sm">
                        No problem! Let me guide you through the setup process
                      </div>
                    </div>
                  </div>

                  {/* Input */}
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type your message..."
                        className="flex-1 bg-muted border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-foreground/50"
                      />
                      <button className="text-primary hover:text-primary/80">→</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
                Intelligent Chat Interface
              </h2>
              <p className="text-lg text-foreground/60 text-balance">
                Our intuitive dashboard makes it easy to manage conversations, track customer interactions, and get real-time insights.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: 'Real-Time Analytics',
                  description: 'Monitor conversation metrics and customer satisfaction scores',
                },
                {
                  title: 'Smart Routing',
                  description: 'Automatically route complex issues to human agents',
                },
                {
                  title: 'Conversation History',
                  description: 'Full access to all customer interactions and preferences',
                },
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0 mt-2" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-foreground/60">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
