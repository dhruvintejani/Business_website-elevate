import React from 'react';
import { Check, Award, Users, Clock, Shield } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { stats } from '../../data/content';

const features = [
  {
    icon: Award,
    title: 'Award-Winning Work',
    description: 'Our work has been recognized by industry leaders with multiple awards for design and innovation.',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'Work directly with a dedicated team of experts who understand your vision and goals.',
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect deadlines and deliver projects on time without compromising quality.',
  },
  {
    icon: Shield,
    title: 'Transparent Process',
    description: 'Clear communication and complete transparency throughout every project phase.',
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 lg:py-32 bg-slate-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Column */}
          <div>
            <SectionHeading
              label="Why Choose Us"
              title="We're not just another *digital agency*"
              description="With over 15 years of experience, we've mastered the art of creating digital experiences that matter. Here's what sets us apart."
              align="left"
              dark
            />

            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {features.map((feature, index) => (
                <AnimatedSection
                  key={feature.title}
                  animation="fade-up"
                  delay={(index * 100) as 0 | 100 | 200 | 300}
                >
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-2">{feature.title}</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Right Column - Stats */}
          <AnimatedSection animation="slide-right">
            <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 lg:p-10">
              <div className="grid grid-cols-2 gap-8">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={`text-center p-6 rounded-2xl bg-white/5 ${
                      index === 0 ? 'border-2 border-blue-500/30' : ''
                    }`}
                  >
                    <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                      {stat.value}
                      <span className="text-blue-400">{stat.suffix}</span>
                    </div>
                    <p className="text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-700">
                <h4 className="text-white font-bold text-lg mb-4">What you get:</h4>
                <ul className="space-y-3">
                  {[
                    'Dedicated project manager',
                    'Weekly progress updates',
                    '24/7 support availability',
                    'Post-launch maintenance',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-white/90">
                      <Check className="w-5 h-5 text-blue-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
