import React from 'react';
import { ArrowRight, Mail, Phone } from 'lucide-react';
import { Button } from '../ui/Button';
import { AnimatedSection } from '../ui/AnimatedSection';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection animation="fade-up">
            <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-blue-100 text-sm font-medium mb-6">
              Ready to Start?
            </span>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={100}>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Let's create something{' '}
              <span className="text-blue-200">extraordinary</span> together
            </h2>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <p className="text-xl text-blue-100 leading-relaxed mb-10 max-w-2xl mx-auto">
              Ready to elevate your digital presence? Get in touch with us today 
              and let's discuss how we can help transform your vision into reality.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={300}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                to="/contact"
                variant="secondary"
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl shadow-blue-900/30"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button
                href="tel:+15551234567"
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                <Phone className="w-5 h-5" />
                Schedule a Call
              </Button>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-blue-100">
              <a
                href="mailto:dhruvintejani58242@gmail.com"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                dhruvintejani58242@gmail.com
              </a>
              <span className="hidden sm:block w-1.5 h-1.5 rounded-full bg-blue-300" />
              <a
                href="tel:+919913871759"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                +91 9913871759
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
