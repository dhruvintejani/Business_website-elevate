import React from 'react';
import { ArrowRight, Code, Palette, TrendingUp, Sparkles, Smartphone, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../data/content';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';

const iconMap: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-6 h-6" />,
  Code: <Code className="w-6 h-6" />,
  Palette: <Palette className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  Smartphone: <Smartphone className="w-6 h-6" />,
  Lightbulb: <Lightbulb className="w-6 h-6" />,
};

export const ServicesPreview: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          label="What We Do"
          title="Services that *drive* growth"
          description="We offer a comprehensive suite of digital services designed to elevate your brand and accelerate your business growth."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <AnimatedSection
              key={service.id}
              animation="fade-up"
              delay={(index % 3) * 100 as 0 | 100 | 200}
            >
              <div className="group h-full bg-white rounded-2xl p-8 border border-slate-100 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2">
                {/* Icon */}
                <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-blue-700 group-hover:text-white transition-all duration-300">
                  {iconMap[service.icon]}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Link */}
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 text-blue-600 font-medium text-sm group-hover:gap-3 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* View All Services */}
        <AnimatedSection animation="fade-up" className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-slate-200 text-slate-700 font-semibold hover:border-blue-600 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300"
          >
            View All Services
            <ArrowRight className="w-5 h-5" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};
