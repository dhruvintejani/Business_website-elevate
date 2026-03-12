import React, { useState } from 'react';
import { ArrowRight, Code, Palette, TrendingUp, Sparkles, Smartphone, Lightbulb, Check, Search, Target, Rocket } from 'lucide-react';
import { services, processSteps } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';
import type { ServiceCategory } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-7 h-7" />,
  Code: <Code className="w-7 h-7" />,
  Palette: <Palette className="w-7 h-7" />,
  TrendingUp: <TrendingUp className="w-7 h-7" />,
  Smartphone: <Smartphone className="w-7 h-7" />,
  Lightbulb: <Lightbulb className="w-7 h-7" />,
};

const processIcons: Record<string, React.ReactNode> = {
  Search: <Search className="w-6 h-6" />,
  Target: <Target className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
  Rocket: <Rocket className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
};

const categories: { value: ServiceCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Services' },
  { value: 'strategy', label: 'Strategy' },
  { value: 'design', label: 'Design' },
  { value: 'development', label: 'Development' },
  { value: 'marketing', label: 'Marketing' },
];

export const Services: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');

  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter((s) => s.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-6">
                Our Services
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Solutions that{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  deliver results
                </span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                From strategy to execution, we offer comprehensive digital services 
                designed to elevate your brand and drive measurable growth.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filters */}
          <AnimatedSection animation="fade-up" className="mb-12">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setActiveCategory(category.value)}
                  className={cn(
                    'px-6 py-3 rounded-xl font-medium transition-all duration-300',
                    activeCategory === category.value
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Services Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <AnimatedSection
                key={service.id}
                animation="fade-up"
                delay={(index % 3) * 100 as 0 | 100 | 200}
              >
                <div className="group h-full bg-white rounded-2xl p-8 border border-slate-100 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2">
                  {/* Category Badge */}
                  <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold uppercase tracking-wide mb-4">
                    {service.category}
                  </span>

                  {/* Icon */}
                  <div className="w-16 h-16 mb-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300">
                    {iconMap[service.icon]}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-slate-600">
                        <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Link */}
                  <Button
                    to="/contact"
                    variant="ghost"
                    className="text-blue-600 hover:text-blue-700 p-0"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            label="Our Process"
            title="How we work *with you*"
            description="Our proven methodology ensures every project is delivered with excellence."
          />

          <div className="max-w-4xl mx-auto">
            {processSteps.map((step, index) => (
              <AnimatedSection
                key={step.id}
                animation={index % 2 === 0 ? 'slide-left' : 'slide-right'}
              >
                <div className={cn(
                  'flex items-start gap-6 mb-12 last:mb-0',
                  index % 2 === 1 && 'lg:flex-row-reverse'
                )}>
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
                      {processIcons[step.icon]}
                    </div>
                  </div>

                  {/* Content */}
                  <div className={cn(
                    'flex-grow bg-white rounded-2xl p-6 border border-slate-100 card-shadow',
                    index % 2 === 1 && 'lg:text-right'
                  )}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-bold text-blue-600">
                        Step {step.id}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing CTA */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-slate-900 to-slate-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-12">
              <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Ready to start your project?
                  </h2>
                  <p className="text-slate-300 leading-relaxed">
                    Get a custom quote tailored to your specific needs and goals. 
                    We'll work with you to create the perfect solution.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-4 lg:items-end">
                  <Button
                    to="/contact"
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Get a Free Quote
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                  <p className="text-slate-400 text-sm text-center lg:text-right">
                    No commitment required
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
