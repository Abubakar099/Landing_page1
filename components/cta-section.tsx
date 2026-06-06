'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-secondary to-accent relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6 text-balance">
          Ready to Transform Your Customer Support?
        </h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto text-balance">
          Join hundreds of companies using ConvoAI to deliver exceptional customer experiences.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
          <Button
            size="lg"
            className="bg-white hover:bg-white/90 text-primary font-semibold px-8 rounded-full"
          >
            Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 font-semibold px-8 rounded-full"
          >
            Schedule Demo
          </Button>
        </div>

        <p className="mt-8 text-white/70 text-sm">
          No credit card required. Get started in 5 minutes.
        </p>
      </div>
    </section>
  );
}
