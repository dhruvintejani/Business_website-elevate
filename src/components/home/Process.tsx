import React from 'react';
import { Search, Target, Palette, Code, Rocket, TrendingUp } from 'lucide-react';
import { processSteps } from '../../data/content';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';

const iconMap: Record<string, React.ElementType> = {
  Search,
  Target,
  Palette,
  Code,
  Rocket,
  TrendingUp,
};

export const Process: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          label="Our Process"
          title="How we bring your *vision* to life"
          description="We follow a proven methodology that ensures every project is delivered with precision, creativity, and measurable results."
        />

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200 -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {processSteps.map((step, index) => {
              const IconComponent = iconMap[step.icon];
              return (
                <AnimatedSection
                  key={step.id}
                  animation="fade-up"
                  delay={(index % 3) * 100 as 0 | 100 | 200}
                >
                  <div className="relative text-center group">
                    {/* Step Number */}
                    <div className="relative inline-flex items-center justify-center mb-6">
                      {/* Background circle */}
                      <div className="w-20 h-20 rounded-full bg-white border-2 border-blue-100 shadow-lg shadow-blue-500/10 flex items-center justify-center group-hover:border-blue-500 transition-all duration-300 relative z-10">
                        <IconComponent className="w-8 h-8 text-blue-600" />
                      </div>
                      {/* Step badge */}
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white text-sm font-bold shadow-lg z-20">
                        {step.id}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed max-w-sm mx-auto">
                      {step.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
