import React from 'react';
import { cn } from '../../utils/cn';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  dark?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  description,
  align = 'center',
  className,
  dark = false,
}) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center max-w-3xl mx-auto',
        className
      )}
    >
      {label && (
        <span
          className={cn(
            'inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4',
            'opacity-0',
            isVisible && 'animate-fade-in-up',
            dark
              ? 'bg-white/10 text-blue-300'
              : 'bg-blue-100 text-blue-700'
          )}
        >
          {label}
        </span>
      )}
      <h2
        className={cn(
          'text-3xl md:text-4xl lg:text-5xl font-bold leading-tight',
          'opacity-0',
          isVisible && 'animate-fade-in-up animation-delay-100',
          dark ? 'text-white' : 'text-slate-900'
        )}
      >
        {title.split(' ').map((word, i) => (
          <span key={i}>
            {word.startsWith('*') && word.endsWith('*') ? (
              <span className={dark ? 'text-blue-400' : 'gradient-text'}>
                {word.slice(1, -1)}
              </span>
            ) : (
              word
            )}{' '}
          </span>
        ))}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-lg md:text-xl leading-relaxed',
            'opacity-0',
            isVisible && 'animate-fade-in-up animation-delay-200',
            dark ? 'text-slate-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
