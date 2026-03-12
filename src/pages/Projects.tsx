import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/content';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';

const categories = [
  'All',
  'Web Development',
  'Brand Identity',
  'Mobile Development',
  'Digital Marketing',
  'UI/UX Design',
  'E-commerce',
];

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-up">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 text-blue-300 text-sm font-medium mb-6">
                Our Work
              </span>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={100}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Projects that{' '}
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  inspire
                </span>
              </h1>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={200}>
              <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
                Explore our portfolio of successful projects and see how we've helped 
                businesses transform their digital presence.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 lg:py-32 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Category Filters */}
          <AnimatedSection animation="fade-up" className="mb-12">
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300',
                    activeCategory === category
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <AnimatedSection
                key={project.id}
                animation="fade-up"
                delay={(index % 3) * 100 as 0 | 100 | 200}
              >
                <div
                  className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {/* Overlay */}
                    <div className={cn(
                      'absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent transition-opacity duration-300',
                      hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                    )}>
                      <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                        <a
                          href={project.link}
                          className="flex-1 py-3 rounded-xl bg-white text-slate-900 font-medium text-center hover:bg-blue-50 transition-colors"
                        >
                          View Project
                        </a>
                        <a
                          href={project.link}
                          className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white hover:text-slate-900 transition-all"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </a>
                      </div>
                    </div>
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-sm text-slate-900 text-sm font-medium">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 mb-4 line-clamp-2">
                      {project.description}
                    </p>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-lg bg-slate-100 text-slate-600 text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <AnimatedSection animation="fade-up">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                  { value: '250+', label: 'Projects Completed' },
                  { value: '98%', label: 'Client Satisfaction' },
                  { value: '15+', label: 'Industry Awards' },
                  { value: '50M+', label: 'Users Reached' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-4xl lg:text-5xl font-bold text-slate-900 mb-2">
                      {stat.value}
                    </div>
                    <p className="text-slate-600">{stat.label}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-gradient-to-br from-blue-600 to-blue-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-400/20 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative">
          <div className="max-w-4xl mx-auto text-center">
            <AnimatedSection animation="fade-up">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                Ready to start your project?
              </h2>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={100}>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Let's create something extraordinary together. Get in touch and let's 
                discuss how we can bring your vision to life.
              </p>
            </AnimatedSection>
            
            <AnimatedSection animation="fade-up" delay={200}>
              <Button
                to="/contact"
                size="lg"
                className="bg-white text-blue-700 hover:bg-blue-50 shadow-xl shadow-blue-900/30"
              >
                Start a Project
                <ArrowRight className="w-5 h-5" />
              </Button>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};
