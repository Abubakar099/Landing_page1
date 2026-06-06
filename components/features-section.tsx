'use client';

import { Card } from '@/components/ui/card';
import {
  Zap,
  MessageSquare,
  BarChart3,
  Shield,
  Globe,
  Cpu,
} from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: '24/7 Support',
      description: 'Provide instant customer support any time of day without human intervention',
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Natural Conversations',
      description: 'AI that understands context and delivers human-like, helpful responses',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Advanced Analytics',
      description: 'Track conversations, sentiment, and customer satisfaction in real-time',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and compliance with major data protection standards',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Multi-Language',
      description: 'Support customers in 50+ languages without additional configuration',
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: 'Easy Integration',
      description: 'Connect to your website, app, or CRM with just a few lines of code',
    },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-balance">
            Powerful Features
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto text-balance">
            Everything you need to deliver exceptional customer experiences powered by AI
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 bg-card group"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:bg-primary group-hover:text-white transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-foreground/60">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
