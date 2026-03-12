import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/content';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { cn } from '../../utils/cn';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <SectionHeading
          label="Testimonials"
          title="What our *clients* say"
          description="Don't just take our word for it. Here's what our clients have to say about working with us."
        />

        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="fade-up">
            {/* Main Testimonial Card */}
            <div className="relative bg-gradient-to-br from-slate-50 to-blue-50/50 rounded-3xl p-8 md:p-12 border border-slate-100">
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center">
                <Quote className="w-6 h-6 text-white" />
              </div>

              <div className="mt-12">
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-xl md:text-2xl text-slate-700 leading-relaxed font-medium mb-8">
                  "{testimonials[activeIndex].content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-lg"
                  />
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">
                      {testimonials[activeIndex].name}
                    </h4>
                    <p className="text-slate-600">
                      {testimonials[activeIndex].role} at{' '}
                      <span className="text-blue-600 font-medium">
                        {testimonials[activeIndex].company}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Navigation */}
              <div className="absolute bottom-8 right-8 flex gap-2">
                <button
                  onClick={prevTestimonial}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextTestimonial}
                  className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Testimonial Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={cn(
                    'w-3 h-3 rounded-full transition-all duration-300',
                    index === activeIndex
                      ? 'w-8 bg-blue-600'
                      : 'bg-slate-300 hover:bg-slate-400'
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </AnimatedSection>

          {/* Client Logos */}
          <AnimatedSection animation="fade-up" delay={200} className="mt-16">
            <p className="text-center text-slate-500 mb-8">
              Trusted by innovative companies worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
              {['TechCorp', 'StartupHub', 'InnovateLab', 'DigitalFirst', 'CloudScale'].map(
                (company) => (
                  <div
                    key={company}
                    className="text-2xl font-bold text-slate-300 hover:text-blue-600 transition-colors duration-300 cursor-pointer"
                  >
                    {company}
                  </div>
                )
              )}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
