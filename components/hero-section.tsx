'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative w-full min-h-screen pt-32 pb-20 flex items-center overflow-hidden"
    >
      {/* Gradient Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-purple-500 to-accent opacity-90" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Work Smarter With Every Chat
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl text-balance">
            Our AI chatbot helps you automate customer support, boost engagement, and deliver instant answers—24/7.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-20 border-blue-700">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 border-blue-700 shadow-lg hover:shadow-xl transition-all duration-300 font-bold px-8 rounded-full active:scale-95"
            >
              Get Started Free
            </Button>

            
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 rounded-full"
            >
              Learn More <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>

          {/* Chat Preview Card */}
          <div className="w-full max-w-4xl">
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-primary to-secondary p-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">SC</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">Steve Chen</h3>
                    <p className="text-white/70 text-sm">chen.steve@email.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-white text-sm">Online</span>
                </div>
              </div>

              {/* Chat Area */}
              <div className="p-8 space-y-6">
                <div>
                  <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-lg max-w-xs">
                    What can I help you with?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="inline-block bg-accent text-white px-4 py-2 rounded-lg max-w-xs">
                    I need help with my order status
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-lg max-w-xs">
                    I can help you track your order!
                  </div>
                  <div className="inline-block bg-white/20 text-white px-4 py-2 rounded-lg max-w-xs">
                    What's your order number?
                  </div>
                </div>
              </div>

              {/* Input Area */}
              <div className="p-6 border-t border-white/10">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Ask anything..."
                    className="w-full bg-white/10 text-white placeholder:text-white/50 border border-white/20 rounded-full py-3 px-6 focus:outline-none focus:border-white/40"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 text-white/70 hover:text-white">
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
