import React from 'react';
import { ArrowRight, Award, Lightbulb, Users, Shield, Linkedin, Twitter } from 'lucide-react';
import { teamMembers, stats, companyValues } from '../data/content';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';

const iconMap: Record<string, React.ElementType> = {
  Award,
  Lightbulb,
  Users,
  Shield,
};

export const About: React.FC = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-6">
                About Us
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                We're passionate about{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  digital excellence
                </span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                For over 15 years, we've been helping businesses transform their digital 
                presence and achieve extraordinary results.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection animation="slide-left">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                  alt="Our team collaborating"
                  className="rounded-2xl shadow-2xl"
                />
                {/* Floating card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl border border-slate-100">
                  <div className="text-4xl font-bold text-blue-600 mb-1">15+</div>
                  <div className="text-slate-600">Years of Excellence</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-right">
              <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-medium mb-6">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 leading-tight">
                From a small studio to a{' '}
                <span className="gradient-text">global agency</span>
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded in 2009, Elevate Digital started as a small design studio with 
                  a big vision: to create digital experiences that truly make a difference. 
                  What began as a team of three passionate creators has grown into a 
                  full-service digital agency with over 50 talented professionals.
                </p>
                <p>
                  Over the years, we've had the privilege of working with startups and 
                  Fortune 500 companies alike, always bringing the same level of dedication 
                  and creativity to every project. Our journey has been defined by our 
                  commitment to excellence and our belief that great design has the power 
                  to transform businesses.
                </p>
                <p>
                  Today, we continue to push boundaries and embrace new technologies, 
                  ensuring our clients stay ahead in an ever-evolving digital landscape.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            label="Our Values"
            title="What *drives* us forward"
            description="Our core values shape every project we undertake and every relationship we build."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyValues.map((value, index) => {
              const IconComponent = iconMap[value.icon];
              return (
                <AnimatedSection
                  key={value.title}
                  animation="fade-up"
                  delay={(index * 100) as 0 | 100 | 200 | 300}
                >
                  <div className="bg-white rounded-2xl p-8 h-full border border-slate-100 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2 group text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform duration-300">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">
                      {value.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <SectionHeading
            label="Our Team"
            title="Meet the *experts* behind our success"
            description="A diverse team of strategists, designers, and developers united by a passion for excellence."
          />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <AnimatedSection
                key={member.id}
                animation="fade-up"
                delay={(index * 100) as 0 | 100 | 200 | 300}
              >
                <div className="group">
                  <div className="relative mb-6 overflow-hidden rounded-2xl">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                        <a
                          href={member.social.linkedin}
                          className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all duration-200"
                        >
                          <Linkedin className="w-5 h-5" />
                        </a>
                        <a
                          href={member.social.twitter}
                          className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-blue-600 transition-all duration-200"
                        >
                          <Twitter className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                  <p className="text-slate-500 text-sm">{member.bio}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 lg:py-32 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <AnimatedSection animation="fade-up">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-5xl lg:text-6xl font-bold text-white mb-2">
                    {stat.value}
                    <span className="text-blue-400">{stat.suffix}</span>
                  </div>
                  <p className="text-slate-400 text-lg">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection animation="fade-up">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to work with us?
              </h2>
              <p className="text-xl text-blue-100 mb-8">
                Let's create something extraordinary together.
              </p>
              <Button
                to="/contact"
                className="bg-white text-blue-700 hover:bg-blue-50"
                size="lg"
              >
                Get in Touch
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};
