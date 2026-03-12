import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { navLinks } from '../../data/content';
import { Button } from '../ui/Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Calculate scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 py-3'
          : 'bg-transparent py-5'
      )}
    >
      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-slate-200/50">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <div className="container mx-auto px-4 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative z-10 flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
              <span className="text-white font-bold text-xl">E</span>
            </div>
            <span className={cn(
              'text-xl font-bold transition-colors duration-300',
              isScrolled || isOpen ? 'text-slate-900' : 'text-white'
            )}>
              Elevate<span className="text-blue-600"></span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'relative text-sm font-medium transition-colors duration-300',
                    'hover:text-blue-600',
                    'after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:bg-blue-600',
                    'after:transition-all after:duration-300',
                    isActive
                      ? 'text-blue-600 after:w-full'
                      : cn(
                          'after:w-0 hover:after:w-full',
                          isScrolled ? 'text-slate-600' : 'text-white/90'
                        )
                  )
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button to="/contact" variant="primary" size="sm">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'lg:hidden relative z-10 p-2 rounded-lg transition-colors',
              isScrolled || isOpen
                ? 'text-slate-900 hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            )}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div
          className={cn(
            'lg:hidden fixed inset-0 bg-white z-40 transition-all duration-300',
            isOpen
              ? 'opacity-100 pointer-events-auto'
              : 'opacity-0 pointer-events-none'
          )}
        >
          <div className="flex flex-col items-center justify-center h-full gap-6">
            {navLinks.map((link, index) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  cn(
                    'text-2xl font-medium transition-all duration-300',
                    'opacity-0 translate-y-4',
                    isOpen && 'animate-fade-in-up',
                    isActive ? 'text-blue-600' : 'text-slate-900 hover:text-blue-600'
                  )
                }
                style={{
                  animationDelay: `${index * 100}ms`,
                  animationFillMode: 'forwards',
                }}
              >
                {link.label}
              </NavLink>
            ))}
            <Button
              to="/contact"
              variant="primary"
              size="lg"
              className={cn(
                'mt-4 opacity-0',
                isOpen && 'animate-fade-in-up animation-delay-500'
              )}
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
