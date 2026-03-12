import React from 'react';
import { ArrowRight, Play, Star } from 'lucide-react';
import { Button } from '../ui/Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse animation-delay-200" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl animate-pulse animation-delay-400" />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative container mx-auto px-4 lg:px-8 py-32 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 mb-8 animate-fade-in-up">
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span className="text-white/90 text-sm font-medium">
                Rated 5.0 by 200+ clients worldwide
              </span>
            </div> */}

            {/* Heading */}
            <h1 className="text-4xl pt-20 md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up animation-delay-100">
              We craft
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                  digital excellence
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10 animate-fade-in-up animation-delay-200">
              Transform your vision into stunning digital experiences. We're a 
              full-service agency specializing in design, development, and digital 
              strategy that drives real results.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up animation-delay-300">
              <Button to="/contact" variant="primary" size="lg">
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Button>
              {/* <Button variant="ghost" size="lg" className="text-white hover:text-white hover:bg-white/10">
                <Play className="w-5 h-5" />
                Watch Showreel
              </Button> */}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-white/10 animate-fade-in-up animation-delay-400">
              <p className="text-slate-400 text-sm mb-4">Trusted by industry leaders</p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-8 opacity-60">
                {['Google', 'Microsoft', 'Airbnb', 'Spotify'].map((brand) => (
                  <span key={brand} className="text-white font-semibold text-lg">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="hidden lg:block animate-fade-in-up animation-delay-300">
            <div className="relative">
              {/* Main Image/Card */}
              <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&h=400&fit=crop"
                  alt="Team collaboration"
                  className="w-full h-64 object-cover rounded-2xl mb-6"
                />
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 border-2 border-slate-800"
                        />
                      ))}
                    </div>
                    <div>
                      <p className="text-white font-medium">50+ Experts</p>
                      <p className="text-slate-400 text-sm">Ready to help</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { value: '250+', label: 'Projects' },
                      { value: '98%', label: 'Satisfaction' },
                      { value: '15+', label: 'Years' },
                    ].map((stat) => (
                      <div key={stat.label} className="text-center">
                        <p className="text-2xl font-bold text-white">{stat.value}</p>
                        <p className="text-slate-400 text-sm">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              {/* <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-2xl animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-slate-900 font-medium">Project Completed</p>
                    <p className="text-slate-500 text-sm">Just now</p>
                  </div>
                </div>
              </div> */}

              <div className="absolute -bottom-4 -left-6 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="text-white">
                    <p className="text-3xl font-bold">4.9</p>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex justify-center pt-2">
          <div className="w-1.5 h-3 rounded-full bg-white/60 animate-pulse" />
        </div>
      </div>
    </section>
  );
};
